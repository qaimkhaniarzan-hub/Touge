const SAMPLING_RATE = 44100;
const SAMPLING_RATE_INVERSE = 1.0 / SAMPLING_RATE;

class LowpassFilter {
  constructor(frequency, lastValue = 0.0) {
    this.frequency = frequency;
    this.alpha = 2.0 * Math.PI * SAMPLING_RATE_INVERSE * frequency / (2.0 * Math.PI * SAMPLING_RATE_INVERSE * frequency + 1.0);
    this.lastValue = lastValue;
  }

  getFilteredValue(value) {
    const filteredValue = this.lastValue + this.alpha * (value - this.lastValue);
    this.lastValue = filteredValue;
    return filteredValue;
  }
}

class Cylinder {
  constructor({ index,
    intakeWaveguideLength,
    exhaustWaveguideLength,
    extractorWaveguideLength,
    intakeOpenReflectionFactor,
    intakeClosedReflectionFactor,
    exhaustOpenReflectionFactor,
    exhaustClosedReflectionFactor,
    ignitionTime }) {
    this.index = index;

    this.cylinderWaveguide = new Waveguide(10, 0.75, 0.75);

    this.intakeWaveguide = new Waveguide(intakeWaveguideLength, 0.01, intakeOpenReflectionFactor);
    this.exhaustWaveguide = new Waveguide(exhaustWaveguideLength, exhaustClosedReflectionFactor, 0.01);
    this.extractorWaveguide = new Waveguide(extractorWaveguideLength, 0.01, 0.01);

    this.intakeOpenReflectionFactor = intakeOpenReflectionFactor;
    this.intakeClosedReflectionFactor = intakeClosedReflectionFactor;

    this.exhaustOpenReflectionFactor = exhaustOpenReflectionFactor;
    this.exhaustClosedReflectionFactor = exhaustClosedReflectionFactor;

    this.ignitionTime = ignitionTime;

    this.intakeValve = null;
    this.exhaustValve = null;
    this.pistonMotion = null;
    this.fuelIgnition = null;
  }

  updateWaveguidesReflectionValues() {
    this.intakeWaveguide.reflectionFactorRight = this.intakeOpenReflectionFactor * this.intakeValve + this.intakeClosedReflectionFactor * (1.0 - this.intakeValve);
    this.cylinderWaveguide.reflectionFactorLeft = this.intakeOpenReflectionFactor * this.intakeValve + this.intakeClosedReflectionFactor * (1.0 - this.intakeValve);

    this.exhaustWaveguide.reflectionFactorLeft = this.exhaustOpenReflectionFactor * this.exhaustValve + this.exhaustClosedReflectionFactor * (1.0 - this.exhaustValve);
    this.cylinderWaveguide.reflectionFactorRight = this.exhaustOpenReflectionFactor * this.exhaustValve + this.exhaustClosedReflectionFactor * (1.0 - this.exhaustValve);
  }

  update(intakeNoise, straightPipeOutputLeft, x, throttle) {
    this.exhaustValve = this._exhaustValve(x);
    this.intakeValve = this._intakeValve(x);
    this.pistonMotion = this._pistonMotion(x);
    this.fuelIgnition = this._fuelIgnition(x, this.ignitionTime);

    this.updateWaveguidesReflectionValues();

    intakeNoise = intakeNoise * this.intakeValve;
    const currentCylinderAmplitude = this.pistonMotion * (1.05 + 0.45 * throttle) + this.fuelIgnition * (3.4 + 3.4 * throttle);

    this.currentCylinderAmplitude = currentCylinderAmplitude;
    this.exhaustOutputLeft = this.exhaustWaveguide.outputLeft;
    this.exhaustOutputRight = this.exhaustWaveguide.outputRight;
    const extractorOutputLeft = this.extractorWaveguide.outputLeft;
    const extractorOutputRight = this.extractorWaveguide.outputRight;
    const cylinderOutputLeft = this.cylinderWaveguide.outputLeft;
    const cylinderOutputRight = this.cylinderWaveguide.outputRight;
    const intakeOutputLeft = this.intakeWaveguide.outputLeft;
    const intakeOutputRight = this.intakeWaveguide.outputRight;

    this.extractorWaveguide.add(this.exhaustWaveguide.outputRight, straightPipeOutputLeft);
    this.exhaustWaveguide.add(cylinderOutputRight * (1.0 - 0 * this.exhaustWaveguide.reflectionFactorLeft), extractorOutputLeft);
    this.cylinderWaveguide.add(currentCylinderAmplitude + intakeOutputRight * (1.0 - this.intakeWaveguide.reflectionFactorRight), extractorOutputLeft * (1.0 - this.exhaustWaveguide.reflectionFactorLeft));
    this.intakeWaveguide.add(intakeNoise, cylinderOutputLeft * (1.0 - this.intakeWaveguide.reflectionFactorRight));
  }

  _exhaustValve(x) {
    if (0.75 < x && x < 1.0) {
      return -Math.sin(4.0 * Math.PI * x);
    }
    return 0;
  }

  _intakeValve(x) {
    if (0 < x && x < 0.25) {
      return Math.sin(4.0 * Math.PI * x);
    }
    return 0;
  }

  _pistonMotion(x) {
    return Math.cos(4.0 * Math.PI * x);
  }

  _fuelIgnition(x, t) {
    if (0.0 < x && x < 0.5 * t) {
      return Math.sin(2.0 * Math.PI * (x / t));
    }
    return 0;
  }
}

class Muffler {
  constructor({ elementLengths, action }) {
    this.elements = [];
    this.elementsCount = elementLengths.length;
    this.elementsCountInverse = 1.0 / this.elementsCount;
    for (let i = 0; i < elementLengths.length; i++) {
      this.elements[i] = new Waveguide(elementLengths[i], 0.0, action);
    }
    this.outputLeft = 0.0;
    this.outputRight = 0.0;
  }

  update(mufflerInput, outletValue) {
    mufflerInput = this.elementsCountInverse * mufflerInput;
    outletValue = this.elementsCountInverse * outletValue;
    this.outputLeft = 0.0;
    this.outputRight = 0.0;
    for (let i = 0; i < this.elementsCount; i++) {
      this.outputLeft += this.elements[i].outputLeft;
      this.outputRight += this.elements[i].outputRight;
      this.elements[i].add(mufflerInput, outletValue);
    }
  }
}

class DelayLine {
  constructor(length) {
    if (length < 1) {
      throw new Error('The length of the delay line needs to be a positive value.');
    }
    this.data = new Float32Array(length);
    this.index = 0;
  }

  setValues(values, factor) {
    if (this.data.length !== values.length) {
      throw new Error('The "values" array needs to have the same length as the delay line.');
    }
    for (let i = 0; i < values.length; i++) {
      this.data[i] = factor * values[i];
    }
  }

  updateLeft(value) {
    this.data[this.index] = value;
    this.index++;
    if (this.index >= this.data.length) {
      this.index = 0;
    }
  }

  updateRight(value) {
    this.data[this.index] = value;
    this.index--;
    if (this.index < 0) {
      this.index = this.data.length - 1;
    }
  }

  getAtPosition(index) {
    index = this.index + index;
    while (index < 0) {
      index += this.data.length;
    }
    while (index >= this.data.length) {
      index -= this.data.length;
    }
    return this.data[index];
  }
}

class Waveguide {
  constructor(length, reflectionFactorLeft, reflectionFactorRight) {
    this.upper = new DelayLine(length);
    this.lower = new DelayLine(length);
    this.reflectionFactorLeft = reflectionFactorLeft;
    this.reflectionFactorRight = reflectionFactorRight;
    this.maxIndex = length - 1;
    this.outputLeft = 0.0;
    this.outputRight = 0.0;
  }

  add(valueLeft, valueRight) {
    const reflectedValueLeft = this.lower.getAtPosition(0 * this.maxIndex) * this.reflectionFactorLeft;
    this.outputLeft = this.lower.getAtPosition(0 * this.maxIndex) * (1.0 - this.reflectionFactorLeft);

    const reflectedValueRight = this.upper.getAtPosition(0 * this.maxIndex) * this.reflectionFactorRight;
    this.outputRight = this.upper.getAtPosition(0 * this.maxIndex) * (1.0 - this.reflectionFactorRight);

    this.upper.updateRight(valueLeft + reflectedValueLeft);
    this.lower.updateLeft(valueRight + reflectedValueRight);
  }
}

class EngineSoundGenerator extends AudioWorkletProcessor {
  constructor(options) {
    super();

    const processorOptions = options.processorOptions;

    this.secondsPerSample = 1.0 / sampleRate;
    this.rpm = 0.0;
    this.currentRevolution = 0.0;
    this.intakeNoiseLowPassFilter = new LowpassFilter(11000.0);
    this.crankshaftLowPassFilter = new LowpassFilter(75.0);
    this.engineLowPassFilter = new LowpassFilter(125.0);

    this.sound = null;
    this.intakeSound = null;
    this.outletSound = null;
    this.raspSound = null;
    this.raspPhase = 0.0;
    this.wobble = 0.0;
    this.updateParameters({
      cylinderCount: processorOptions.cylinders,
      intakeWaveguideLength: processorOptions.intakeWaveguideLength,
      exhaustWaveguideLength: processorOptions.exhaustWaveguideLength,
      extractorWaveguideLength: processorOptions.extractorWaveguideLength,
      intakeOpenReflectionFactor: processorOptions.intakeOpenReflectionFactor,
      intakeClosedReflectionFactor: processorOptions.intakeClosedReflectionFactor,
      exhaustOpenReflectionFactor: processorOptions.exhaustOpenReflectionFactor,
      exhaustClosedReflectionFactor: processorOptions.exhaustClosedReflectionFactor,
      ignitionTime: processorOptions.ignitionTime,
      straightPipeWaveguideLength: processorOptions.straightPipeWaveguideLength,
      straightPipeReflectionFactor: processorOptions.straightPipeReflectionFactor,
      mufflerElementsLength: processorOptions.mufflerElementsLength,
      action: processorOptions.action,
      outletWaveguideLength: processorOptions.outletWaveguideLength,
      outletReflectionFactor: processorOptions.outletReflectionFactor,
    });

    this.port.onmessage = (event) => {
      this.updateParameters(event.data);
    };
  }

  updateParameters({ cylinderCount,
    intakeWaveguideLength, exhaustWaveguideLength,
    extractorWaveguideLength,
    intakeOpenReflectionFactor, intakeClosedReflectionFactor,
    exhaustOpenReflectionFactor, exhaustClosedReflectionFactor, ignitionTime,
    straightPipeWaveguideLength, straightPipeReflectionFactor,
    mufflerElementsLength, action,
    outletWaveguideLength, outletReflectionFactor }) {
    this.cylinders = [];
    this.cylindersCountInverse = 1.0 / cylinderCount;
    for (let i = 0; i < cylinderCount; i++) {
      this.cylinders.push(new Cylinder({ index: i,
        intakeWaveguideLength,
        exhaustWaveguideLength,
        extractorWaveguideLength,
        intakeOpenReflectionFactor,
        intakeClosedReflectionFactor,
        exhaustOpenReflectionFactor,
        exhaustClosedReflectionFactor,
        ignitionTime }));
    }
    this.straightPipe = new Waveguide(straightPipeWaveguideLength, straightPipeReflectionFactor, straightPipeReflectionFactor);
    this.muffler = new Muffler({ elementLengths: mufflerElementsLength, action });
    this.outlet = new Waveguide(outletWaveguideLength, outletReflectionFactor, outletReflectionFactor);
  }

  static get parameterDescriptors() {
    return [{
      name: 'throttle',
      defaultValue: 0.0,
      minValue: 0.0,
      maxValue: 1.0,
      automationRate: 'a-rate',
    }, {
      name: 'rpm',
      defaultValue: 0.0,
      minValue: 0.0,
      automationRate: 'a-rate',
    }];
  }

  _updateSample(index) {
    this.sound[index] = 0.0;

    let intakeNoise = this.intakeNoiseLowPassFilter.getFilteredValue(2.0 * Math.random() - 1.0);
    if (this.rpm < 25.0) {
      intakeNoise = 0;
    }
    const thr = this.throttle;
    intakeNoise *= 0.22 + 0.78 * thr;

    const crankshaftValue = this.crankshaftLowPassFilter.getFilteredValue(0.02 * Math.random());
    for (let i = 0; i < this.cylinders.length; i++) {
      const x = this.currentRevolution + i * (this.cylindersCountInverse + crankshaftValue);
      this.cylinders[i].update(intakeNoise, this.straightPipe.outputLeft, x % 1, thr);
      this.sound[index] += this.cylinders[i].cylinderWaveguide.outputLeft;
    }
    this.currentRevolution += this.secondsPerSample * this.rpm / 120.0;

    if (this.currentRevolution > 1.0) {
      this.currentRevolution -= 1.0;
    }

    this.intakeSound[index] = 0;
    for (let i = 0; i < this.cylinders.length; i++) {
      this.intakeSound[index] += this.cylinders[i].intakeWaveguide.outputLeft;
    }

    let straightPipeInput = 0.0;

    for (let i = 0; i < this.cylinders.length; i++) {
      straightPipeInput += this.cylinders[i].extractorWaveguide.outputRight;
    }

    this.straightPipe.add(straightPipeInput, this.muffler.outputLeft);
    this.outlet.add(this.muffler.outputRight, 0.0);
    this.outletSound[index] = this.outlet.outputRight;

    this.muffler.update(this.straightPipe.outputRight, this.outlet.outputLeft);

    if (this.raspSound) {
      if (this.rpm < 25.0) {
        this.raspSound[index] = 0.0;
      } else {
        const cyc = this.currentRevolution + crankshaftValue * 0.25;
        const w = 6.283185307179586 * cyc * this.cylinders.length;
        const cw = Math.cos(w), sw = Math.sin(w);
        let ck = 1.0, sk = 0.0, sum = 0.0, norm = 0.0;
        const p = 0.82 - 0.18 * thr;
        const order = this.cylinders.length > 4 ? 14 : 12;
        for (let k = 1; k <= order; k++) {
          const nc = ck * cw - sk * sw;
          sk = sk * cw + ck * sw;
          ck = nc;
          const a = Math.pow(k, -p);
          sum += a * (ck + 0.32 * sk);
          norm += a;
        }
        this.wobble += (Math.random() - 0.5 - this.wobble) * 0.0012;
        const lope = 1.0 + (0.16 - 0.09 * Math.min(1.0, this.rpm / 6500.0)) * Math.sin(6.283185307179586 * cyc * 2.0 + 0.5) + this.wobble * 0.55;
        const body = sum / norm * (0.55 + 0.45 * thr) * lope;
        this.raspSound[index] = Math.tanh(body * 2.1) * 0.78;
      }
    }
  }

  process(inputList, outputList, parameters) {
    this.chunkSize = outputList[0][0].length;
    const channelIntake = outputList[0][0];
    const channelEngineBlockVibrations = outputList[1][0];
    const channelOutlet = outputList[2][0];
    this.raspSound = outputList[3] ? outputList[3][0] : null;
    this.sound = channelEngineBlockVibrations;
    this.intakeSound = channelIntake;
    this.outletSound = channelOutlet;
    for (let i = 0; i < this.chunkSize; i++) {
      this.throttle = parameters.throttle.length > 1 ? parameters.throttle[i] : parameters.throttle[0];
      this.rpm = parameters.rpm.length > 1 ? parameters.rpm[i] : parameters.rpm[0];

      this._updateSample(i);
    }

    for (let i = 0; i < this.chunkSize; i++) {
      channelEngineBlockVibrations[i] = this.engineLowPassFilter.getFilteredValue(this.sound[i]);
    }
    return true;
  }
}

registerProcessor('engine-sound-processor', EngineSoundGenerator);
