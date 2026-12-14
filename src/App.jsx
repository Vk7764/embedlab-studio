import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  Cpu,
  Play,
  Pause,
  RotateCcw,
  Upload,
  Terminal,
  Sliders,
  BookOpen,
  HelpCircle,
  Volume2,
  VolumeX,
  Monitor,
  Smartphone,
  Check,
  X,
  Zap,
  Radio,
  Thermometer,
  Sun,
  Gauge,
  Code2,
  Layers
} from 'lucide-react';

/**
 * ============================================================================
 * EMBEDLAB STUDIO — EMBEDDED C, MICROCONTROLLER & IOT SENSOR VIRTUAL LAB
 * Single-File Self-Contained Virtual Lab for Phones, Laptops & Smartboards
 * ============================================================================
 */

const EMBED_THEMES = {
  cyanDark: {
    id: 'cyanDark',
    name: 'Embedded Cyan Dark',
    isLight: false,
    bg: '#060B10',
    canvasBg: '#070E16',
    panel: '#0B131D',
    panelAlt: '#101C2B',
    border: '#1D2F45',
    pcbBody: '#0D3B66',
    pcbAccent: '#1D6FA5',
    breadboard: '#132030',
    lcdBg: '#163A24',
    lcdText: '#6EE7B7',
    accent: '#10B981',
    accentAlt: '#38BDF8',
    accentSoft: 'rgba(16, 185, 129, 0.16)',
    text: '#E6F1FA',
    muted: '#8299B5'
  },
  arduinoTeal: {
    id: 'arduinoTeal',
    name: 'Arduino Teal Workbench',
    isLight: false,
    bg: '#041014',
    canvasBg: '#06161C',
    panel: '#091E26',
    panelAlt: '#0E2A35',
    border: '#184454',
    pcbBody: '#005F73',
    pcbAccent: '#0A9396',
    breadboard: '#0D2630',
    lcdBg: '#0B3954',
    lcdText: '#7AE582',
    accent: '#14B8A6',
    accentAlt: '#2DD4BF',
    accentSoft: 'rgba(20, 184, 166, 0.16)',
    text: '#E6FAFC',
    muted: '#7CA3B0'
  },
  whiteboard: {
    id: 'whiteboard',
    name: 'Classroom Whiteboard Light',
    isLight: true,
    bg: '#F8FAFC',
    canvasBg: '#F1F5F9',
    panel: '#FFFFFF',
    panelAlt: '#E2E8F0',
    border: '#CBD5E1',
    pcbBody: '#0369A1',
    pcbAccent: '#0284C7',
    breadboard: '#E2E8F0',
    lcdBg: '#1E3A2F',
    lcdText: '#A7F3D0',
    accent: '#0284C7',
    accentAlt: '#059669',
    accentSoft: 'rgba(2, 132, 199, 0.12)',
    text: '#0F172A',
    muted: '#475569'
  },
  amberLogic: {
    id: 'amberLogic',
    name: 'Amber Logic Lab',
    isLight: false,
    bg: '#090704',
    canvasBg: '#0E0A05',
    panel: '#140F08',
    panelAlt: '#21180D',
    border: '#3D2E18',
    pcbBody: '#452709',
    pcbAccent: '#92400E',
    breadboard: '#1C140B',
    lcdBg: '#271A07',
    lcdText: '#FBBF24',
    accent: '#F59E0B',
    accentAlt: '#34D399',
    accentSoft: 'rgba(245, 158, 11, 0.16)',
    text: '#FFF7E8',
    muted: '#A38B68'
  }
};

/**
 * ============================================================================
 * 8 PRE-BUILT EMBEDDED & IOT SYLLABUS LAB EXPERIMENTS (4 UNITS)
 * ============================================================================
 */
const EMBED_EXPERIMENTS = [
  {
    id: 'exp01',
    unit: 'Unit 1 — Digital I/O & Actuators',
    title: 'Exp 01: LED Chaser & Traffic Signal Timing',
    shortTitle: 'Exp 01: LED Chaser & Traffic Signal',
    defaults: { distance: 65, temp: 26, light: 650, pot: 512, button: false },
    activePins: [8, 9, 10],
    pinout: [
      { pin: 'D8', component: 'Green LED (GO)', mode: 'OUTPUT (5V)' },
      { pin: 'D9', component: 'Yellow LED (WAIT)', mode: 'OUTPUT (5V)' },
      { pin: 'D10', component: 'Red LED (STOP)', mode: 'OUTPUT (5V)' },
      { pin: 'GND', component: 'Common Cathode Rail', mode: '0V Reference' }
    ],
    formulas: [
      'Current Limiting Resistor: R = (Vcc − Vf) / If = (5.0V − 2.0V) / 15mA ≈ 220 Ω',
      'Cycle Period T = T_green + T_yellow + T_red'
    ],
    theory:
      'Digital output pins on the ATmega328P switch between logic LOW (0V) and logic HIGH (+5V) using pinMode() and digitalWrite(). By sequencing D8 (Green), D9 (Yellow), and D10 (Red) with timed delays, the microcontroller implements a deterministic state machine for traffic control.',
    code: `// Exp 01: LED Chaser & Traffic Signal Timing
// Edit delay(ms) values below and click "Upload & Run"

int stepIndex = 0;

void setup() {
  pinMode(8, OUTPUT);   // Green LED
  pinMode(9, OUTPUT);   // Yellow LED
  pinMode(10, OUTPUT);  // Red LED
  Serial.begin(9600);
  lcd.begin(16, 2);
}

void loop() {
  stepIndex = stepIndex + 1;
  if (stepIndex > 3) {
    stepIndex = 1;
  }

  if (stepIndex == 1) {
    digitalWrite(8, HIGH);
    digitalWrite(9, LOW);
    digitalWrite(10, LOW);
    lcd.setCursor(0, 0);
    lcd.print("SIGNAL: GREEN GO");
    lcd.setCursor(0, 1);
    lcd.print("Pin D8 = HIGH   ");
    Serial.println("Traffic State: GREEN (D8 HIGH)");
    delay(650);
  } else if (stepIndex == 2) {
    digitalWrite(8, LOW);
    digitalWrite(9, HIGH);
    digitalWrite(10, LOW);
    lcd.setCursor(0, 0);
    lcd.print("SIGNAL: YELLOW  ");
    lcd.setCursor(0, 1);
    lcd.print("Pin D9 = HIGH   ");
    Serial.println("Traffic State: YELLOW (D9 HIGH)");
    delay(450);
  } else {
    digitalWrite(8, LOW);
    digitalWrite(9, LOW);
    digitalWrite(10, HIGH);
    lcd.setCursor(0, 0);
    lcd.print("SIGNAL: RED STOP");
    lcd.setCursor(0, 1);
    lcd.print("Pin D10 = HIGH  ");
    Serial.println("Traffic State: RED (D10 HIGH)");
    delay(650);
  }
}`
  },
  {
    id: 'exp02',
    unit: 'Unit 1 — Digital I/O & Actuators',
    title: 'Exp 02: Push-Button Latch & Piezo Buzzer Alarm',
    shortTitle: 'Exp 02: Push-Button Latch & Alarm',
    defaults: { distance: 80, temp: 25, light: 700, pot: 512, button: false },
    activePins: [2, 6, 8, 10],
    pinout: [
      { pin: 'D2', component: 'Tactile Push Button', mode: 'INPUT_PULLUP' },
      { pin: 'D6', component: 'Piezo Buzzer', mode: 'OUTPUT (Tone)' },
      { pin: 'D8', component: 'Safe Status LED (Green)', mode: 'OUTPUT' },
      { pin: 'D10', component: 'Alarm LED (Red)', mode: 'OUTPUT' }
    ],
    formulas: [
      'Digital Input Thresholds: V_IL ≤ 1.5V (LOW), V_IH ≥ 3.0V (HIGH)',
      'Toggle State Logic: armed = !armed on Rising Edge'
    ],
    theory:
      'Pressing the tactile push button on D2 (either on the breadboard canvas or in the Sensor Panel) changes digitalRead(2) from LOW to HIGH. Edge detection toggles a software latch variable so one press arms the piezo buzzer and red alert LED, and the next press disarms it.',
    code: `// Exp 02: Push-Button Latch & Piezo Buzzer Alarm
// Press the D2 Push Button on the board or left panel!

int alarmArmed = 0;
int prevBtn = 0;

void setup() {
  pinMode(2, INPUT);    // Tactile Push Button
  pinMode(6, OUTPUT);   // Piezo Buzzer
  pinMode(8, OUTPUT);   // Green Safe LED
  pinMode(10, OUTPUT);  // Red Alarm LED
  Serial.begin(9600);
  lcd.begin(16, 2);
}

void loop() {
  int btnState = digitalRead(2);

  if (btnState == HIGH && prevBtn == LOW) {
    if (alarmArmed == 0) {
      alarmArmed = 1;
    } else {
      alarmArmed = 0;
    }
    Serial.print("Button Toggled -> Alarm = ");
    Serial.println(alarmArmed);
  }
  prevBtn = btnState;

  if (alarmArmed == 1) {
    digitalWrite(10, HIGH);
    digitalWrite(8, LOW);
    tone(6, 880);
    lcd.setCursor(0, 0);
    lcd.print("ALARM: ARMED!   ");
    lcd.setCursor(0, 1);
    lcd.print("Buzzer D6 ACTIVE");
  } else {
    digitalWrite(10, LOW);
    digitalWrite(8, HIGH);
    noTone(6);
    lcd.setCursor(0, 0);
    lcd.print("SYSTEM: SAFE    ");
    lcd.setCursor(0, 1);
    lcd.print("Press D2 to Arm ");
  }
  delay(180);
}`
  },
  {
    id: 'exp03',
    unit: 'Unit 2 — Analog ADC (10-Bit) & PWM (8-Bit)',
    title: 'Exp 03: Potentiometer ADC to PWM LED Dimmer',
    shortTitle: 'Exp 03: Potentiometer ADC → PWM Dimmer',
    defaults: { distance: 70, temp: 25, light: 650, pot: 680, button: false },
    activePins: [9, 'A0'],
    pinout: [
      { pin: 'A0', component: 'Potentiometer Wiper', mode: '10-Bit ADC (0–1023)' },
      { pin: 'D9 (~)', component: 'Yellow Dimmer LED', mode: '8-Bit PWM (0–255)' },
      { pin: '5V / GND', component: 'Potentiometer Ends', mode: 'Reference Supply' }
    ],
    formulas: [
      '10-Bit ADC Code: ADC = round((Vin / 5.0V) × 1023)',
      '8-Bit PWM Duty: PWM = map(ADC, 0, 1023, 0, 255)',
      'Duty Cycle (%) = (PWM / 255) × 100%'
    ],
    theory:
      'The ATmega328P Successive Approximation ADC converts an analog voltage (0.0V–5.0V) on pin A0 into a 10-bit integer (0–1023). The map() function scales this 10-bit reading into an 8-bit PWM duty cycle (0–255) on Timer1 pin D9 (~), smoothly controlling LED brightness.',
    code: `// Exp 03: Potentiometer ADC (10-bit) to PWM (8-bit) Dimmer
// Move the Potentiometer slider to vary brightness!

void setup() {
  pinMode(9, OUTPUT);   // PWM ~ Pin D9
  Serial.begin(9600);
  lcd.begin(16, 2);
}

void loop() {
  int adcVal = analogRead(A0);          // 0 to 1023
  int pwmVal = map(adcVal, 0, 1023, 0, 255);
  float volts = (adcVal * 5.0) / 1023.0;
  int dutyPct = (pwmVal * 100) / 255;

  analogWrite(9, pwmVal);

  lcd.setCursor(0, 0);
  lcd.print("ADC:");
  lcd.print(adcVal);
  lcd.print(" V:");
  lcd.print(volts);
  lcd.print("V   ");

  lcd.setCursor(0, 1);
  lcd.print("PWM:");
  lcd.print(pwmVal);
  lcd.print(" (");
  lcd.print(dutyPct);
  lcd.print("%)    ");

  Serial.print("A0 ADC = ");
  Serial.print(adcVal);
  Serial.print(" | PWM D9 = ");
  Serial.println(pwmVal);

  delay(220);
}`
  },
  {
    id: 'exp04',
    unit: 'Unit 2 — Analog ADC (10-Bit) & PWM (8-Bit)',
    title: 'Exp 04: Ultrasonic Distance Radar & Parking Alert',
    shortTitle: 'Exp 04: Ultrasonic Radar & Parking Alert',
    defaults: { distance: 22, temp: 26, light: 650, pot: 512, button: false },
    activePins: [4, 6, 7, 8, 9, 10],
    pinout: [
      { pin: 'D7', component: 'HC-SR04 TRIG Pin', mode: 'OUTPUT (10µs Pulse)' },
      { pin: 'D4', component: 'HC-SR04 ECHO Pin', mode: 'INPUT (pulseIn)' },
      { pin: 'D8 / D9 / D10', component: 'Safe / Caution / Stop LEDs', mode: 'OUTPUT' },
      { pin: 'D6', component: 'Parking Alert Buzzer', mode: 'OUTPUT (Tone)' }
    ],
    formulas: [
      'Speed of Sound v ≈ 340 m/s = 0.034 cm/µs',
      'Distance (cm) = (Echo_Duration_µs × 0.034) / 2'
    ],
    theory:
      'The HC-SR04 Ultrasonic Sensor transmits a 40 kHz acoustic burst from TRIG (D7) and measures the round-trip echo pulse width on ECHO (D4). Dividing (duration × 0.034 cm/µs) by 2 yields one-way obstacle distance in centimeters, triggering caution/danger LEDs and buzzer alerts below 25 cm.',
    code: `// Exp 04: Ultrasonic Distance Radar & Parking Alert
// Adjust Obstacle Distance slider (2 - 200 cm) to test!

int trigPin = 7;
int echoPin = 4;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(6, OUTPUT);   // Buzzer
  pinMode(8, OUTPUT);   // Green LED (Safe)
  pinMode(9, OUTPUT);   // Yellow LED (Caution)
  pinMode(10, OUTPUT);  // Red LED (Danger)
  Serial.begin(9600);
  lcd.begin(16, 2);
}

void loop() {
  long duration = pulseIn(echoPin, HIGH);
  int distance = (duration * 0.034) / 2;

  lcd.setCursor(0, 0);
  lcd.print("Dist: ");
  lcd.print(distance);
  lcd.print(" cm      ");

  if (distance < 25) {
    digitalWrite(10, HIGH);
    digitalWrite(9, LOW);
    digitalWrite(8, LOW);
    tone(6, 1000);
    lcd.setCursor(0, 1);
    lcd.print("ALERT: TOO CLOSE");
    Serial.print("DANGER! Distance = ");
    Serial.print(distance);
    Serial.println(" cm");
  } else if (distance < 60) {
    digitalWrite(10, LOW);
    digitalWrite(9, HIGH);
    digitalWrite(8, LOW);
    noTone(6);
    lcd.setCursor(0, 1);
    lcd.print("CAUTION: SLOW   ");
    Serial.print("Caution Distance = ");
    Serial.print(distance);
    Serial.println(" cm");
  } else {
    digitalWrite(10, LOW);
    digitalWrite(9, LOW);
    digitalWrite(8, HIGH);
    noTone(6);
    lcd.setCursor(0, 1);
    lcd.print("PATH CLEAR      ");
    Serial.print("Clear Distance = ");
    Serial.print(distance);
    Serial.println(" cm");
  }

  delay(240);
}`
  },
  {
    id: 'exp05',
    unit: 'Unit 3 — Sensors & 16×2 LCD Interfacing',
    title: 'Exp 05: Digital Thermometer on 16×2 LCD',
    shortTitle: 'Exp 05: Digital Thermometer (16×2 LCD)',
    defaults: { distance: 75, temp: 34.5, light: 650, pot: 512, button: false },
    activePins: [8, 10, 'A1'],
    pinout: [
      { pin: 'A1', component: 'Analog Temp Sensor (LM35)', mode: '10-Bit ADC Input' },
      { pin: 'D10', component: 'Cooling Fan / Overheat LED', mode: 'OUTPUT (> 32°C)' },
      { pin: 'D8', component: 'Normal Temp LED', mode: 'OUTPUT (≤ 32°C)' },
      { pin: 'I2C / 4-Bit', component: '16×2 Character LCD', mode: 'Display Bus' }
    ],
    formulas: [
      'Analog Voltage: Vout = (ADC_A1 / 1023.0) × 5.0 V',
      'Temperature (°C) = Vout × 100.0  (10 mV / °C scaling)'
    ],
    theory:
      'An analog temperature transducer connected to A1 outputs a linear voltage proportional to Celsius temperature (10 mV/°C). The firmware converts the 10-bit ADC code into degrees Celsius, updates the 16×2 LCD display, and activates the Red cooling indicator on D10 when temperature exceeds 32.0°C.',
    code: `// Exp 05: Digital Thermometer on 16x2 LCD
// Adjust Ambient Temperature (0 - 50 C) to trigger cooling!

void setup() {
  pinMode(8, OUTPUT);   // Normal Temp LED
  pinMode(10, OUTPUT);  // Cooling Alert LED
  Serial.begin(9600);
  lcd.begin(16, 2);
}

void loop() {
  int rawAdc = analogRead(A1);
  float voltage = (rawAdc * 5.0) / 1023.0;
  float tempC = voltage * 100.0;

  lcd.setCursor(0, 0);
  lcd.print("Temp: ");
  lcd.print(tempC);
  lcd.print(" C    ");

  if (tempC > 32.0) {
    digitalWrite(10, HIGH);
    digitalWrite(8, LOW);
    lcd.setCursor(0, 1);
    lcd.print("FAN ON: HIGH TMP");
    Serial.print("HIGH TEMP ALERT: ");
    Serial.print(tempC);
    Serial.println(" C");
  } else {
    digitalWrite(10, LOW);
    digitalWrite(8, HIGH);
    lcd.setCursor(0, 1);
    lcd.print("STATUS: OPTIMAL ");
    Serial.print("Normal Temp: ");
    Serial.print(tempC);
    Serial.println(" C");
  }

  delay(260);
}`
  },
  {
    id: 'exp06',
    unit: 'Unit 3 — Sensors & 16×2 LCD Interfacing',
    title: 'Exp 06: Automatic Street Light (LDR Sensor)',
    shortTitle: 'Exp 06: Automatic Street Light (LDR)',
    defaults: { distance: 80, temp: 24, light: 260, pot: 512, button: false },
    activePins: [8, 9, 10, 'A2'],
    pinout: [
      { pin: 'A2', component: 'LDR Voltage Divider', mode: 'Analog Light (0–1023)' },
      { pin: 'D8, D9, D10', component: 'Street Lamp LED Array', mode: 'OUTPUT (Night ON)' }
    ],
    formulas: [
      'Divider Voltage: V_A2 = 5.0V × R_fixed / (R_LDR + R_fixed)',
      'Darkness Condition: analogRead(A2) < 420 → Street Lamps ON'
    ],
    theory:
      'A Light Dependent Resistor (LDR) decreases its resistance as ambient light increases. Wired in a voltage divider on pin A2, bright daylight produces a high ADC value (> 420), keeping street lights OFF. At dusk or night (< 420), the microcontroller automatically switches on all three street lamp LEDs.',
    code: `// Exp 06: Automatic Street Light Controller (LDR Sensor)
// Drag Light Level / LDR (0 - 1023) below 420 for Night Mode!

void setup() {
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
  Serial.begin(9600);
  lcd.begin(16, 2);
}

void loop() {
  int lightVal = analogRead(A2);

  lcd.setCursor(0, 0);
  lcd.print("LDR Light: ");
  lcd.print(lightVal);
  lcd.print("   ");

  if (lightVal < 420) {
    digitalWrite(8, HIGH);
    digitalWrite(9, HIGH);
    digitalWrite(10, HIGH);
    lcd.setCursor(0, 1);
    lcd.print("NIGHT: LAMPS ON ");
    Serial.print("NIGHT MODE (LDR=");
    Serial.print(lightVal);
    Serial.println(") -> Lamps ON");
  } else {
    digitalWrite(8, LOW);
    digitalWrite(9, LOW);
    digitalWrite(10, LOW);
    lcd.setCursor(0, 1);
    lcd.print("DAY: LAMPS OFF  ");
    Serial.print("DAY MODE (LDR=");
    Serial.print(lightVal);
    Serial.println(") -> Lamps OFF");
  }

  delay(250);
}`
  },
  {
    id: 'exp07',
    unit: 'Unit 4 — Robotics & Smart IoT Automation',
    title: 'Exp 07: Servo Motor Smart Toll Gate (0°–90°)',
    shortTitle: 'Exp 07: Servo Smart Toll Gate (0°–90°)',
    defaults: { distance: 24, temp: 27, light: 720, pot: 512, button: false },
    activePins: [4, 5, 7, 8, 10],
    pinout: [
      { pin: 'D5 (~)', component: 'SG90 Micro Servo PWM', mode: '50Hz Pulse (1–2ms)' },
      { pin: 'D7 / D4', component: 'HC-SR04 Vehicle Sensor', mode: 'TRIG / ECHO' },
      { pin: 'D8 / D10', component: 'Gate Open / Closed LEDs', mode: 'OUTPUT' }
    ],
    formulas: [
      'Servo PWM Frame: 20 ms period (50 Hz)',
      'Pulse Width: 1.0 ms → 0° (Closed), 1.5 ms → 90° (Open)'
    ],
    theory:
      'An SG90 hobby servo motor interprets 50 Hz PWM pulse widths on pin D5 to position its output shaft accurately between 0° and 180°. When the HC-SR04 ultrasonic sensor detects an approaching vehicle closer than 35 cm, the microcontroller rotates the toll barrier to 90° and lights the Green GO LED.',
    code: `// Exp 07: Servo Motor Smart Toll Gate (0 to 90 deg)
// Move Obstacle Distance < 35 cm to open the toll barrier!

void setup() {
  pinMode(7, OUTPUT);   // Ultrasonic TRIG
  pinMode(4, INPUT);    // Ultrasonic ECHO
  pinMode(8, OUTPUT);   // Green Open LED
  pinMode(10, OUTPUT);  // Red Closed LED
  servo.attach(5);      // SG90 Servo on D5
  Serial.begin(9600);
  lcd.begin(16, 2);
}

void loop() {
  long duration = pulseIn(4, HIGH);
  int distCm = (duration * 0.034) / 2;

  if (distCm < 35) {
    servo.write(90);
    digitalWrite(8, HIGH);
    digitalWrite(10, LOW);
    lcd.setCursor(0, 0);
    lcd.print("GATE: OPEN (90d)");
    lcd.setCursor(0, 1);
    lcd.print("Vehicle: ");
    lcd.print(distCm);
    lcd.print(" cm   ");
    Serial.print("Vehicle detected at ");
    Serial.print(distCm);
    Serial.println(" cm -> Gate 90 deg");
  } else {
    servo.write(0);
    digitalWrite(8, LOW);
    digitalWrite(10, HIGH);
    lcd.setCursor(0, 0);
    lcd.print("GATE: CLOSED(0d)");
    lcd.setCursor(0, 1);
    lcd.print("Waiting Vehicle ");
    Serial.println("Lane clear -> Gate 0 deg");
  }

  delay(250);
}`
  },
  {
    id: 'exp08',
    unit: 'Unit 4 — Robotics & Smart IoT Automation',
    title: 'Exp 08: Smart Home IoT Climate & Security Hub',
    shortTitle: 'Exp 08: Smart Home IoT Security Hub',
    defaults: { distance: 45, temp: 29.0, light: 350, pot: 512, button: false },
    activePins: [4, 5, 6, 7, 8, 9, 10, 'A1', 'A2'],
    pinout: [
      { pin: 'A1 / A2', component: 'Temp + LDR Sensors', mode: 'Multi-Channel ADC' },
      { pin: 'D7 / D4', component: 'Ultrasonic Perimeter', mode: 'Intrusion Radar' },
      { pin: 'D5 (~)', component: 'Smart Vent / Lock Servo', mode: 'PWM Actuator' },
      { pin: 'UART TX', component: '9600 Baud IoT Telemetry', mode: 'Serial Stream' }
    ],
    formulas: [
      'Multi-Sensor Polling Cycle: T_poll = 300 ms (~3.3 Hz)',
      'Telemetry Packet: {"temp": C, "ldr": ADC, "dist": cm}'
    ],
    theory:
      'Modern IoT edge nodes continuously sample multiple analog and digital sensors in a unified super-loop, fuse environmental thresholds locally for instant actuation (lighting, cooling, intrusion alert), and stream structured telemetry frames over UART Serial to a cloud gateway.',
    code: `// Exp 08: Smart Home IoT Climate & Security Hub
// Adjust Temp, Light (LDR) & Distance sliders together!

void setup() {
  pinMode(7, OUTPUT);
  pinMode(4, INPUT);
  pinMode(6, OUTPUT);
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
  pinMode(10, OUTPUT);
  servo.attach(5);
  Serial.begin(9600);
  lcd.begin(16, 2);
}

void loop() {
  float tempC = (analogRead(A1) * 5.0 / 1023.0) * 100.0;
  int lightVal = analogRead(A2);
  int distCm = (pulseIn(4, HIGH) * 0.034) / 2;

  // Porch Light Automation (LDR < 420)
  if (lightVal < 420) {
    digitalWrite(9, HIGH);
  } else {
    digitalWrite(9, LOW);
  }

  // Climate Vent Servo Control (Temp > 30 C)
  if (tempC > 30.0) {
    servo.write(75);
    digitalWrite(8, HIGH);
  } else {
    servo.write(15);
    digitalWrite(8, LOW);
  }

  // Perimeter Security Alert (Distance < 25 cm)
  if (distCm < 25) {
    digitalWrite(10, HIGH);
    tone(6, 950);
  } else {
    digitalWrite(10, LOW);
    noTone(6);
  }

  lcd.setCursor(0, 0);
  lcd.print("T:");
  lcd.print(tempC);
  lcd.print("C L:");
  lcd.print(lightVal);
  lcd.print("  ");

  lcd.setCursor(0, 1);
  lcd.print("D:");
  lcd.print(distCm);
  lcd.print("cm ");
  if (distCm < 25) {
    lcd.print("INTRUDER!");
  } else {
    lcd.print("SECURE   ");
  }

  Serial.print("IOT_TLM -> Temp=");
  Serial.print(tempC);
  Serial.print("C, LDR=");
  Serial.print(lightVal);
  Serial.print(", Dist=");
  Serial.println(distCm);

  delay(300);
}`
  }
];

/**
 * ============================================================================
 * WEB AUDIO PIEZO BUZZER SYNTHESIZER (MUTED BY DEFAULT)
 * ============================================================================
 */
class PiezoAudioSynth {
  constructor() {
    this.ctx = null;
    this.osc = null;
    this.gain = null;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.osc = this.ctx.createOscillator();
      this.gain = this.ctx.createGain();
      this.osc.type = 'square';
      this.osc.frequency.value = 880;
      this.gain.gain.value = 0;
      this.osc.connect(this.gain);
      this.gain.connect(this.ctx.destination);
      this.osc.start();
    }
  }

  update(enabled, buzzerActive, freqHz, isRunning) {
    if (!enabled || !buzzerActive || !isRunning) {
      if (this.gain && this.ctx) {
        this.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.02);
      }
      return;
    }
    this.init();
    if (!this.ctx || !this.osc || !this.gain) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const safeFreq = Math.min(2000, Math.max(250, freqHz || 880));
    this.osc.frequency.setTargetAtTime(safeFreq, this.ctx.currentTime, 0.02);
    this.gain.gain.setTargetAtTime(0.02, this.ctx.currentTime, 0.02);
  }

  dispose() {
    if (this.osc) {
      try {
        this.osc.stop();
      } catch {
        // Ignore already stopped
      }
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
    }
  }
}

/**
 * ============================================================================
 * SAFE EMBEDDED C SKETCH PARSER & INTERPRETER (NO EVAL)
 * Supports setup(), loop(), variables, if/else if/else, pinMode, digitalWrite,
 * digitalRead, analogRead, analogWrite, pulseIn, map, Serial.print/println,
 * lcd.setCursor/print/clear, servo.write, tone/noTone, and delay().
 * ============================================================================
 */
function stripComments(src) {
  return src
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '');
}

function splitTopLevel(str, delimiter) {
  const parts = [];
  let depthParen = 0;
  let depthBracket = 0;
  let inQuotes = false;
  let current = '';

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (ch === '"' && str[i - 1] !== '\\') {
      inQuotes = !inQuotes;
      current += ch;
      continue;
    }
    if (!inQuotes) {
      if (ch === '(') depthParen++;
      else if (ch === ')') depthParen--;
      else if (ch === '[') depthBracket++;
      else if (ch === ']') depthBracket--;
      else if (ch === delimiter && depthParen === 0 && depthBracket === 0) {
        parts.push(current.trim());
        current = '';
        continue;
      }
    }
    current += ch;
  }
  if (current.trim().length > 0) parts.push(current.trim());
  return parts;
}

function extractFunctionBody(cleanCode, fnName) {
  const regex = new RegExp(`\\bvoid\\s+${fnName}\\s*\\([^)]*\\)\\s*\\{`);
  const match = regex.exec(cleanCode);
  if (!match) return { body: '', endIndex: -1 };
  let start = match.index + match[0].length;
  let depth = 1;
  let i = start;
  while (i < cleanCode.length && depth > 0) {
    if (cleanCode[i] === '{') depth++;
    else if (cleanCode[i] === '}') depth--;
    i++;
  }
  return {
    body: cleanCode.slice(start, i - 1),
    startIndex: match.index,
    endIndex: i
  };
}

function parseStatements(blockStr) {
  const stmts = [];
  let i = 0;
  const n = blockStr.length;

  const skipWs = () => {
    while (i < n && /\s/.test(blockStr[i])) i++;
  };

  const readBalanced = (openCh, closeCh) => {
    if (blockStr[i] !== openCh) return '';
    i++; // consume openCh
    let depth = 1;
    let inQuotes = false;
    const start = i;
    while (i < n && depth > 0) {
      const ch = blockStr[i];
      if (ch === '"' && blockStr[i - 1] !== '\\') inQuotes = !inQuotes;
      if (!inQuotes) {
        if (ch === openCh) depth++;
        else if (ch === closeCh) depth--;
      }
      i++;
    }
    return blockStr.slice(start, i - 1);
  };

  while (i < n) {
    skipWs();
    if (i >= n) break;

    // Check for 'if (...) { ... } else if (...) { ... } else { ... }'
    if (blockStr.slice(i).startsWith('if') && !/[a-zA-Z0-9_]/.test(blockStr[i + 2] || '')) {
      i += 2;
      skipWs();
      const cond = readBalanced('(', ')');
      skipWs();
      const thenBody = readBalanced('{', '}');
      const branches = [{ cond, body: parseStatements(thenBody) }];
      let elseBody = null;

      while (true) {
        skipWs();
        if (
          blockStr.slice(i).startsWith('else') &&
          !/[a-zA-Z0-9_]/.test(blockStr[i + 4] || '')
        ) {
          i += 4;
          skipWs();
          if (
            blockStr.slice(i).startsWith('if') &&
            !/[a-zA-Z0-9_]/.test(blockStr[i + 2] || '')
          ) {
            i += 2;
            skipWs();
            const elifCond = readBalanced('(', ')');
            skipWs();
            const elifBody = readBalanced('{', '}');
            branches.push({ cond: elifCond, body: parseStatements(elifBody) });
          } else {
            const rawElse = readBalanced('{', '}');
            elseBody = parseStatements(rawElse);
            break;
          }
        } else {
          break;
        }
      }

      stmts.push({ type: 'if', branches, elseBody });
      continue;
    }

    // Otherwise read until semicolon ';'
    let inQuotes = false;
    const start = i;
    while (i < n) {
      const ch = blockStr[i];
      if (ch === '"' && blockStr[i - 1] !== '\\') inQuotes = !inQuotes;
      if (!inQuotes && ch === ';') {
        i++;
        break;
      }
      i++;
    }
    const line = blockStr.slice(start, i).replace(/;$/, '').trim();
    if (line) {
      stmts.push({ type: 'expr', text: line });
    }
  }

  return stmts;
}

function compileEmbeddedSketch(rawCode) {
  const clean = stripComments(rawCode);
  const setupInfo = extractFunctionBody(clean, 'setup');
  const loopInfo = extractFunctionBody(clean, 'loop');

  if (loopInfo.endIndex === -1) {
    throw new Error('Missing void loop() { ... } block in Embedded C sketch.');
  }

  // Extract global declarations outside setup() and loop()
  let globalPart = clean;
  const ranges = [setupInfo, loopInfo]
    .filter((r) => r.endIndex !== -1)
    .sort((a, b) => b.startIndex - a.startIndex);
  ranges.forEach((r) => {
    globalPart = globalPart.slice(0, r.startIndex) + ' ' + globalPart.slice(r.endIndex);
  });

  return {
    globals: parseStatements(globalPart),
    setup: parseStatements(setupInfo.body),
    loop: parseStatements(loopInfo.body)
  };
}

/**
 * Recursive-Descent Expression Evaluator for Embedded C
 */
function evaluateCExpr(exprStr, env, hwBridge) {
  const s = exprStr.trim();
  if (!s) return 0;

  // String literal "..."
  if (s.startsWith('"') && s.endsWith('"') && s.length >= 2) {
    // Check there are no unescaped quotes inside
    let inner = s.slice(1, -1);
    if (!inner.includes('"')) return inner;
  }

  // Logical OR ||
  const orParts = splitLogicalOp(s, '||');
  if (orParts.length > 1) {
    return orParts.some((p) => Boolean(evaluateCExpr(p, env, hwBridge))) ? 1 : 0;
  }

  // Logical AND &&
  const andParts = splitLogicalOp(s, '&&');
  if (andParts.length > 1) {
    return andParts.every((p) => Boolean(evaluateCExpr(p, env, hwBridge))) ? 1 : 0;
  }

  // Comparison operators: ==, !=, <=, >=, <, >
  const cmpMatch = findTopLevelOperator(s, ['==', '!=', '<=', '>=', '<', '>']);
  if (cmpMatch) {
    const left = evaluateCExpr(s.slice(0, cmpMatch.index), env, hwBridge);
    const right = evaluateCExpr(s.slice(cmpMatch.index + cmpMatch.op.length), env, hwBridge);
    switch (cmpMatch.op) {
      case '==':
        return left == right ? 1 : 0;
      case '!=':
        return left != right ? 1 : 0;
      case '<=':
        return Number(left) <= Number(right) ? 1 : 0;
      case '>=':
        return Number(left) >= Number(right) ? 1 : 0;
      case '<':
        return Number(left) < Number(right) ? 1 : 0;
      case '>':
        return Number(left) > Number(right) ? 1 : 0;
      default:
        return 0;
    }
  }

  // Addition / Subtraction: +, - (right-to-left for left-associativity)
  const addMatch = findTopLevelOperatorRight(s, ['+', '-']);
  if (addMatch && addMatch.index > 0) {
    const prevChar = s.slice(0, addMatch.index).trim().slice(-1);
    if (!['+', '-', '*', '/', '%', '(', ','].includes(prevChar)) {
      const left = evaluateCExpr(s.slice(0, addMatch.index), env, hwBridge);
      const right = evaluateCExpr(s.slice(addMatch.index + 1), env, hwBridge);
      if (addMatch.op === '+') {
        if (typeof left === 'string' || typeof right === 'string') {
          return String(left) + String(right);
        }
        return Number(left) + Number(right);
      }
      return Number(left) - Number(right);
    }
  }

  // Multiplication / Division / Modulo: *, /, %
  const mulMatch = findTopLevelOperatorRight(s, ['*', '/', '%']);
  if (mulMatch && mulMatch.index > 0) {
    const left = Number(evaluateCExpr(s.slice(0, mulMatch.index), env, hwBridge));
    const right = Number(evaluateCExpr(s.slice(mulMatch.index + 1), env, hwBridge));
    if (mulMatch.op === '*') return left * right;
    if (mulMatch.op === '/') return right === 0 ? 0 : left / right;
    return right === 0 ? 0 : left % right;
  }

  // Unary minus or logical NOT
  if (s.startsWith('-')) {
    return -Number(evaluateCExpr(s.slice(1), env, hwBridge));
  }
  if (s.startsWith('!')) {
    return evaluateCExpr(s.slice(1), env, hwBridge) ? 0 : 1;
  }

  // Parenthesized expression (...)
  if (s.startsWith('(') && s.endsWith(')')) {
    let depth = 0;
    let wrapsEntire = true;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === '(') depth++;
      else if (s[i] === ')') depth--;
      if (depth === 0 && i < s.length - 1) {
        wrapsEntire = false;
        break;
      }
    }
    if (wrapsEntire) {
      return evaluateCExpr(s.slice(1, -1), env, hwBridge);
    }
  }

  // Function call: fnName(arg1, arg2, ...)
  const fnMatch = /^([a-zA-Z_][a-zA-Z0-9_.]*)\s*\(([\s\S]*)\)$/.exec(s);
  if (fnMatch) {
    const fnName = fnMatch[1];
    const rawArgs = fnMatch[2].trim();
    const args = rawArgs ? splitTopLevel(rawArgs, ',').map((a) => evaluateCExpr(a, env, hwBridge)) : [];
    return hwBridge.callFunction(fnName, args);
  }

  // Numeric literal
  if (/^[0-9]+(\.[0-9]+)?$/.test(s)) {
    return parseFloat(s);
  }

  // Built-in Arduino Constants
  const CONSTANTS = {
    HIGH: 1,
    LOW: 0,
    INPUT: 0,
    OUTPUT: 1,
    INPUT_PULLUP: 2,
    true: 1,
    false: 0,
    A0: 14,
    A1: 15,
    A2: 16,
    A3: 17,
    A4: 18,
    A5: 19
  };
  if (Object.prototype.hasOwnProperty.call(CONSTANTS, s)) {
    return CONSTANTS[s];
  }

  // Variable lookup
  if (Object.prototype.hasOwnProperty.call(env, s)) {
    return env[s];
  }

  return 0;
}

function splitLogicalOp(s, op) {
  const parts = [];
  let depth = 0;
  let inQuotes = false;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '"' && s[i - 1] !== '\\') inQuotes = !inQuotes;
    if (!inQuotes) {
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (depth === 0 && s.slice(i, i + op.length) === op) {
        parts.push(s.slice(start, i).trim());
        i += op.length - 1;
        start = i + 1;
      }
    }
  }
  parts.push(s.slice(start).trim());
  return parts;
}

function findTopLevelOperator(s, ops) {
  let depth = 0;
  let inQuotes = false;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '"' && s[i - 1] !== '\\') inQuotes = !inQuotes;
    if (!inQuotes) {
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (depth === 0) {
        for (const op of ops) {
          if (s.slice(i, i + op.length) === op) {
            return { op, index: i };
          }
        }
      }
    }
  }
  return null;
}

function findTopLevelOperatorRight(s, ops) {
  let depth = 0;
  let inQuotes = false;
  for (let i = s.length - 1; i >= 0; i--) {
    const ch = s[i];
    if (ch === '"' && s[i - 1] !== '\\') inQuotes = !inQuotes;
    if (!inQuotes) {
      if (ch === ')') depth++;
      else if (ch === '(') depth--;
      else if (depth === 0 && ops.includes(ch)) {
        return { op: ch, index: i };
      }
    }
  }
  return null;
}

function executeStatements(stmts, env, hwBridge, guard = { steps: 0 }) {
  for (const stmt of stmts) {
    guard.steps++;
    if (guard.steps > 600) break;

    if (stmt.type === 'if') {
      let matched = false;
      for (const br of stmt.branches) {
        if (evaluateCExpr(br.cond, env, hwBridge)) {
          executeStatements(br.body, env, hwBridge, guard);
          matched = true;
          break;
        }
      }
      if (!matched && stmt.elseBody) {
        executeStatements(stmt.elseBody, env, hwBridge, guard);
      }
    } else if (stmt.type === 'expr') {
      const line = stmt.text.trim();
      if (!line) continue;

      // Variable declaration with optional assignment: int x = 5; or float temp = ...;
      const declMatch = /^(?:const\s+)?(?:int|float|double|long|bool|boolean|String|unsigned\s+int|unsigned\s+long)\s+([a-zA-Z_][a-zA-Z0-9_]*)(?:\s*=\s*([\s\S]+))?$/.exec(
        line
      );
      if (declMatch) {
        const varName = declMatch[1];
        const rhs = declMatch[2];
        env[varName] = rhs !== undefined ? evaluateCExpr(rhs, env, hwBridge) : 0;
        continue;
      }

      // Increment / Decrement: x++; or x--;
      const incMatch = /^([a-zA-Z_][a-zA-Z0-9_]*)\s*(\+\+|--)$/.exec(line);
      if (incMatch) {
        const v = incMatch[1];
        env[v] = (Number(env[v]) || 0) + (incMatch[2] === '++' ? 1 : -1);
        continue;
      }

      // Assignment: varName = expr; (excluding ==, !=, <=, >=)
      const assignIdx = findSingleEquals(line);
      if (assignIdx > 0) {
        const lhs = line.slice(0, assignIdx).trim();
        const rhs = line.slice(assignIdx + 1).trim();
        if (/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(lhs)) {
          env[lhs] = evaluateCExpr(rhs, env, hwBridge);
          continue;
        }
      }

      // Standalone function call
      evaluateCExpr(line, env, hwBridge);
    }
  }
}

function findSingleEquals(line) {
  let depth = 0;
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"' && line[i - 1] !== '\\') inQuotes = !inQuotes;
    if (!inQuotes) {
      if (ch === '(') depth++;
      else if (ch === ')') depth--;
      else if (depth === 0 && ch === '=') {
        const prev = line[i - 1];
        const next = line[i + 1];
        if (!['=', '!', '<', '>'].includes(prev) && next !== '=') {
          return i;
        }
      }
    }
  }
  return -1;
}

/**
 * ============================================================================
 * 60FPS HIGH-DPI ATMEGA328P / ARDUINO UNO R3 & BREADBOARD CANVAS RENDERER
 * ============================================================================
 */
function drawHardwareCanvas(ctx, width, height, state, theme, smartboardMode) {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = theme.canvasBg;
  ctx.fillRect(0, 0, width, height);

  // Subtle Engineering Blueprint Dot Grid
  ctx.fillStyle = theme.isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(148, 163, 184, 0.09)';
  const step = 22;
  for (let gx = 14; gx < width; gx += step) {
    for (let gy = 14; gy < height; gy += step) {
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
  }

  const isNarrow = width < 640;
  const pad = isNarrow ? 10 : 18;
  const gap = isNarrow ? 10 : 18;

  // Responsive Layout: Side-by-side on Laptop/Smartboard, Stacked on Narrow Phone
  const mcuRect = isNarrow
    ? { x: pad, y: pad, w: width - pad * 2, h: Math.max(185, height * 0.43) }
    : {
        x: pad,
        y: pad,
        w: Math.min(340, (width - pad * 2 - gap) * 0.43),
        h: height - pad * 2
      };

  const bbRect = isNarrow
    ? {
        x: pad,
        y: mcuRect.y + mcuRect.h + gap,
        w: width - pad * 2,
        h: Math.max(210, height - mcuRect.h - pad * 2 - gap)
      }
    : {
        x: mcuRect.x + mcuRect.w + gap,
        y: pad,
        w: width - mcuRect.w - pad * 2 - gap,
        h: height - pad * 2
      };

  const labelFont = smartboardMode
    ? '800 11.5px ui-monospace, SFMono-Regular, Menlo, monospace'
    : '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';

  // ==========================================================================
  // 1. DRAW ATMEGA328P / ARDUINO UNO R3 MICROCONTROLLER PCB
  // ==========================================================================
  ctx.save();
  ctx.fillStyle = theme.pcbBody;
  ctx.strokeStyle = theme.pcbAccent;
  ctx.lineWidth = 2.2;
  roundRectPath(ctx, mcuRect.x, mcuRect.y, mcuRect.w, mcuRect.h, 14);
  ctx.fill();
  ctx.stroke();

  // USB-B Port (Top Left of PCB)
  ctx.fillStyle = '#94A3B8';
  ctx.fillRect(mcuRect.x + 18, mcuRect.y - 5, 38, 24);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(mcuRect.x + 18, mcuRect.y - 5, 38, 24);

  // DC Barrel Power Jack (Bottom Left of PCB)
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(mcuRect.x + 16, mcuRect.y + mcuRect.h - 22, 34, 26);

  // Board Title & Status LEDs (ON, TX, RX, L)
  ctx.fillStyle = '#FFFFFF';
  ctx.font = smartboardMode ? '800 14px sans-serif' : '800 12px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('UNO R3 • ATmega328P', mcuRect.x + 66, mcuRect.y + 22);

  // TX / RX UART & ON LEDs
  const ledsMcu = [
    { label: 'ON', active: true, color: '#22C55E', offset: 0 },
    { label: 'TX', active: state.txBlink, color: '#FACC15', offset: 34 },
    { label: 'RX', active: false, color: '#38BDF8', offset: 68 }
  ];
  ledsMcu.forEach((led) => {
    const lx = mcuRect.x + 72 + led.offset;
    const ly = mcuRect.y + 38;
    if (led.active) {
      ctx.save();
      ctx.fillStyle = led.color;
      ctx.shadowColor = led.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(lx, ly, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.arc(lx, ly, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.font = '700 8.5px monospace';
    ctx.fillText(led.label, lx + 7, ly + 3);
  });

  // ATmega328P DIP-28 Microcontroller Chip in Center of PCB
  const chipW = Math.min(96, mcuRect.w * 0.34);
  const chipH = Math.min(115, mcuRect.h * 0.44);
  const chipX = mcuRect.x + mcuRect.w * 0.32 - chipW * 0.35;
  const chipY = mcuRect.y + mcuRect.h * 0.54 - chipH * 0.5;
  ctx.fillStyle = '#0F172A';
  ctx.strokeStyle = '#64748B';
  ctx.lineWidth = 1.4;
  roundRectPath(ctx, chipX, chipY, chipW, chipH, 5);
  ctx.fill();
  ctx.stroke();

  // IC Pins along left and right edges of ATmega328P
  ctx.fillStyle = '#CBD5E1';
  const pinCount = 9;
  for (let p = 0; p < pinCount; p++) {
    const py = chipY + 10 + (p / (pinCount - 1)) * (chipH - 20);
    ctx.fillRect(chipX - 5, py - 2, 5, 4);
    ctx.fillRect(chipX + chipW, py - 2, 5, 4);
  }
  ctx.fillStyle = '#94A3B8';
  ctx.font = '700 8.5px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('ATMEGA328P', chipX + chipW / 2, chipY + chipH / 2 + 3);

  // Digital Pins Header (Right Edge of PCB: D2..D10)
  const digitalPins = [
    { pin: 10, label: 'D10~' },
    { pin: 9, label: 'D9~' },
    { pin: 8, label: 'D8' },
    { pin: 7, label: 'D7' },
    { pin: 6, label: 'D6~' },
    { pin: 5, label: 'D5~' },
    { pin: 4, label: 'D4' },
    { pin: 2, label: 'D2' }
  ];
  const analogPins = [
    { pin: 14, label: 'A0' },
    { pin: 15, label: 'A1' },
    { pin: 16, label: 'A2' }
  ];

  const pinCoords = {};
  const headerX = mcuRect.x + mcuRect.w - 16;
  const totalSlots = digitalPins.length + analogPins.length + 1;
  const startPinY = mcuRect.y + 56;
  const availPinH = Math.max(100, mcuRect.h - 72);

  digitalPins.forEach((dp, idx) => {
    const py = startPinY + (idx / totalSlots) * availPinH;
    const isActive =
      (state.digitalOut[dp.pin] || 0) > 0 ||
      (state.pwmOut[dp.pin] || 0) > 0 ||
      state.activePins.includes(dp.pin);
    pinCoords[dp.pin] = { x: headerX, y: py };

    ctx.fillStyle = isActive ? '#38BDF8' : '#1E293B';
    ctx.strokeStyle = isActive ? '#FFFFFF' : '#94A3B8';
    ctx.lineWidth = 1.2;
    ctx.fillRect(headerX - 5, py - 5, 10, 10);
    ctx.strokeRect(headerX - 5, py - 5, 10, 10);

    ctx.fillStyle = isActive ? '#FFFFFF' : 'rgba(255,255,255,0.82)';
    ctx.font = labelFont;
    ctx.textAlign = 'right';
    ctx.fillText(dp.label, headerX - 9, py + 3.5);
  });

  analogPins.forEach((ap, idx) => {
    const slotIdx = digitalPins.length + 1 + idx;
    const py = startPinY + (slotIdx / totalSlots) * availPinH;
    const isActive = state.activePins.includes(ap.label);
    pinCoords[ap.pin] = { x: headerX, y: py };

    ctx.fillStyle = isActive ? '#10B981' : '#1E293B';
    ctx.strokeStyle = isActive ? '#FFFFFF' : '#94A3B8';
    ctx.lineWidth = 1.2;
    ctx.fillRect(headerX - 5, py - 5, 10, 10);
    ctx.strokeRect(headerX - 5, py - 5, 10, 10);

    ctx.fillStyle = isActive ? '#6EE7B7' : 'rgba(255,255,255,0.82)';
    ctx.font = labelFont;
    ctx.textAlign = 'right';
    ctx.fillText(ap.label, headerX - 9, py + 3.5);
  });

  ctx.restore();

  // ==========================================================================
  // 2. DRAW SOLDERLESS PROTOTYPING BREADBOARD & PERIPHERALS
  // ==========================================================================
  ctx.save();
  ctx.fillStyle = theme.breadboard;
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.8;
  roundRectPath(ctx, bbRect.x, bbRect.y, bbRect.w, bbRect.h, 14);
  ctx.fill();
  ctx.stroke();

  // Breadboard +5V (Red) & GND (Blue) Power Bus Stripes
  ctx.strokeStyle = '#EF4444';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(bbRect.x + 14, bbRect.y + 10);
  ctx.lineTo(bbRect.x + bbRect.w - 14, bbRect.y + 10);
  ctx.stroke();

  ctx.strokeStyle = '#3B82F6';
  ctx.beginPath();
  ctx.moveTo(bbRect.x + 14, bbRect.y + bbRect.h - 10);
  ctx.lineTo(bbRect.x + bbRect.w - 14, bbRect.y + bbRect.h - 10);
  ctx.stroke();

  const innerX = bbRect.x + 14;
  const innerY = bbRect.y + 20;
  const innerW = bbRect.w - 28;
  const innerH = bbRect.h - 40;

  const colW = (innerW - 12) / 2;
  const rowH = (innerH - 12) / 2;

  // --------------------------------------------------------------------------
  // MODULE A (Top-Left): 16x2 CHARACTER LCD DISPLAY
  // --------------------------------------------------------------------------
  const lcdBox = { x: innerX, y: innerY, w: colW, h: rowH };
  ctx.fillStyle = '#0F172A';
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 1.6;
  roundRectPath(ctx, lcdBox.x, lcdBox.y, lcdBox.w, lcdBox.h, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '700 9px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('16×2 CHARACTER LCD', lcdBox.x + 8, lcdBox.y + 13);

  // Backlit LCD Screen Window
  const scrPad = 8;
  const scrY = lcdBox.y + 18;
  const scrH = Math.max(36, lcdBox.h - 26);
  ctx.fillStyle = theme.lcdBg;
  roundRectPath(ctx, lcdBox.x + scrPad, scrY, lcdBox.w - scrPad * 2, scrH, 5);
  ctx.fill();

  ctx.fillStyle = theme.lcdText;
  ctx.font = smartboardMode
    ? '800 13.5px ui-monospace, SFMono-Regular, Menlo, monospace'
    : '800 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.textAlign = 'left';
  ctx.fillText(
    (state.lcd0 || 'EmbedLab Ready  ').slice(0, 16),
    lcdBox.x + scrPad + 7,
    scrY + scrH * 0.38
  );
  ctx.fillText(
    (state.lcd1 || 'ATmega328P 16MHz').slice(0, 16),
    lcdBox.x + scrPad + 7,
    scrY + scrH * 0.78
  );

  // --------------------------------------------------------------------------
  // MODULE B (Top-Right): HC-SR04 ULTRASONIC SENSOR + MOVING OBSTACLE
  // --------------------------------------------------------------------------
  const usBox = { x: innerX + colW + 12, y: innerY, w: colW, h: rowH };
  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, usBox.x, usBox.y, usBox.w, usBox.h, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = theme.accentAlt;
  ctx.font = '700 9px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`HC-SR04 RADAR (${state.distanceCm} cm)`, usBox.x + 8, usBox.y + 13);

  // HC-SR04 Blue Module & Twin Transducers
  const sensorX = usBox.x + 12;
  const sensorY = usBox.y + 22;
  const sensorH = Math.max(32, usBox.h - 32);
  ctx.fillStyle = '#0284C7';
  roundRectPath(ctx, sensorX, sensorY, 22, sensorH, 4);
  ctx.fill();

  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.arc(sensorX + 11, sensorY + sensorH * 0.28, 6.5, 0, Math.PI * 2);
  ctx.arc(sensorX + 11, sensorY + sensorH * 0.72, 6.5, 0, Math.PI * 2);
  ctx.fill();

  // Moving Obstacle Block mapped from distanceCm (2..200 cm)
  const normDist = Math.min(1, Math.max(0, (state.distanceCm - 2) / 198));
  const trackStart = sensorX + 32;
  const trackEnd = usBox.x + usBox.w - 22;
  const obsX = trackStart + normDist * Math.max(20, trackEnd - trackStart);

  // Animated Sonar Arcs between Sensor and Obstacle
  const waveSpan = Math.max(12, obsX - (sensorX + 24));
  for (let w = 0; w < 3; w++) {
    const progress = ((state.animPhase * 0.9 + w / 3) % 1);
    const arcR = 8 + progress * (waveSpan - 6);
    ctx.save();
    ctx.strokeStyle = state.distanceCm < 25 ? '#EF4444' : theme.accentAlt;
    ctx.globalAlpha = (1 - progress) * 0.75;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(sensorX + 22, sensorY + sensorH * 0.5, arcR, -0.45, 0.45);
    ctx.stroke();
    ctx.restore();
  }

  // Virtual Obstacle Target Block
  ctx.fillStyle = state.distanceCm < 25 ? '#EF4444' : '#F59E0B';
  roundRectPath(ctx, obsX, sensorY + 4, 12, sensorH - 8, 3);
  ctx.fill();

  // --------------------------------------------------------------------------
  // MODULE C (Bottom-Left): SG90 SERVO MOTOR + TACTILE PUSH BUTTON (D2)
  // --------------------------------------------------------------------------
  const actBox = { x: innerX, y: innerY + rowH + 12, w: colW, h: rowH };
  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, actBox.x, actBox.y, actBox.w, actBox.h, 8);
  ctx.fill();
  ctx.stroke();

  // SG90 Servo Motor (Left half of actBox)
  const servoCx = actBox.x + actBox.w * 0.3;
  const servoCy = actBox.y + actBox.h * 0.56;
  ctx.fillStyle = theme.accent;
  ctx.font = '700 9px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`SG90 SERVO: ${Math.round(state.servoAngle)}°`, actBox.x + 8, actBox.y + 13);

  ctx.fillStyle = '#0369A1';
  roundRectPath(ctx, servoCx - 22, servoCy - 14, 44, 28, 4);
  ctx.fill();

  // Rotating Servo Horn Arm
  ctx.save();
  ctx.translate(servoCx, servoCy);
  const rad = (-state.servoAngle * Math.PI) / 180;
  ctx.rotate(rad);
  ctx.fillStyle = '#F8FAFC';
  roundRectPath(ctx, -4, -4, 30, 8, 4);
  ctx.fill();
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Interactive Clickable Tactile Push Button (D2) (Right half of actBox)
  const btnW = Math.min(68, actBox.w * 0.36);
  const btnH = Math.min(44, actBox.h * 0.52);
  const btnX = actBox.x + actBox.w - btnW - 10;
  const btnY = actBox.y + actBox.h * 0.55 - btnH * 0.5;

  // Store button hitbox in ref via state callback object for direct canvas clicking
  if (state.buttonHitboxRef) {
    state.buttonHitboxRef.current = { x: btnX, y: btnY, w: btnW, h: btnH };
  }

  ctx.fillStyle = '#334155';
  roundRectPath(ctx, btnX, btnY, btnW, btnH, 6);
  ctx.fill();

  ctx.fillStyle = state.buttonPressed ? '#10B981' : '#EF4444';
  roundRectPath(
    ctx,
    btnX + 6,
    btnY + (state.buttonPressed ? 7 : 4),
    btnW - 12,
    btnH - 12,
    5
  );
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 9.5px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(state.buttonPressed ? 'D2: HIGH' : 'BTN D2', btnX + btnW / 2, btnY + btnH / 2 + 2);

  // --------------------------------------------------------------------------
  // MODULE D (Bottom-Right): 3 STATUS/PWM LEDS (D8, D9, D10) + PIEZO BUZZER (D6)
  // --------------------------------------------------------------------------
  const ioBox = { x: innerX + colW + 12, y: innerY + rowH + 12, w: colW, h: rowH };
  ctx.fillStyle = theme.panel;
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, ioBox.x, ioBox.y, ioBox.w, ioBox.h, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = theme.muted;
  ctx.font = '700 9px monospace';
  ctx.textAlign = 'left';
  ctx.fillText('LED ARRAY & PIEZO BUZZER', ioBox.x + 8, ioBox.y + 13);

  const ledConfigs = [
    { pin: 8, label: 'D8', color: '#22C55E', glow: 'rgba(34, 197, 94, 0.75)' },
    { pin: 9, label: 'D9~', color: '#FACC15', glow: 'rgba(250, 204, 21, 0.75)' },
    { pin: 10, label: 'D10', color: '#EF4444', glow: 'rgba(239, 68, 68, 0.75)' }
  ];

  const ledY = ioBox.y + ioBox.h * 0.52;
  ledConfigs.forEach((lc, idx) => {
    const lx = ioBox.x + 24 + idx * (ioBox.w * 0.22);
    const pwmVal = state.pwmOut[lc.pin];
    const digVal = state.digitalOut[lc.pin] || 0;
    const brightness = pwmVal !== undefined ? pwmVal / 255 : digVal > 0 ? 1 : 0;

    if (brightness > 0.02) {
      ctx.save();
      ctx.fillStyle = lc.color;
      ctx.shadowColor = lc.glow;
      ctx.shadowBlur = 18 * brightness;
      ctx.globalAlpha = 0.25 + 0.75 * brightness;
      ctx.beginPath();
      ctx.arc(lx, ledY, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = brightness > 0.05 ? lc.color : 'rgba(148,163,184,0.25)';
    ctx.strokeStyle = lc.color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(lx, ledY, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = theme.text;
    ctx.font = '700 9px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(lc.label, lx, ledY + 21);
  });

  // Piezo Buzzer (D6) on right side of ioBox
  const buzX = ioBox.x + ioBox.w - 28;
  const buzY = ledY;
  ctx.fillStyle = '#0F172A';
  ctx.strokeStyle = state.buzzerActive ? '#F59E0B' : '#64748B';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(buzX, buzY, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.arc(buzX, buzY, 4, 0, Math.PI * 2);
  ctx.fill();

  if (state.buzzerActive) {
    const pulseR = 16 + ((state.animPhase * 2) % 1) * 10;
    ctx.save();
    ctx.strokeStyle = '#F59E0B';
    ctx.globalAlpha = 0.7;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(buzX, buzY, pulseR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  ctx.fillStyle = theme.text;
  ctx.font = '700 9px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('D6 BUZ', buzX, buzY + 21);

  // ==========================================================================
  // 3. DRAW COLORED JUMPER WIRES FROM MICROCONTROLLER TO BREADBOARD
  // ==========================================================================
  if (!isNarrow) {
    const wireRoutes = [
      { pin: 10, target: { x: ioBox.x + 24 + 2 * (ioBox.w * 0.22), y: ledY }, color: '#EF4444' },
      { pin: 9, target: { x: ioBox.x + 24 + ioBox.w * 0.22, y: ledY }, color: '#FACC15' },
      { pin: 8, target: { x: ioBox.x + 24, y: ledY }, color: '#22C55E' },
      { pin: 7, target: { x: usBox.x + 12, y: usBox.y + 34 }, color: '#38BDF8' },
      { pin: 6, target: { x: buzX, y: buzY }, color: '#F59E0B' },
      { pin: 5, target: { x: servoCx, y: servoCy }, color: '#A855F7' },
      { pin: 2, target: { x: btnX, y: btnY + btnH / 2 }, color: '#10B981' }
    ];

    wireRoutes.forEach((wr) => {
      const startPt = pinCoords[wr.pin];
      if (!startPt) return;
      const isLive =
        (state.digitalOut[wr.pin] || 0) > 0 ||
        (state.pwmOut[wr.pin] || 0) > 0 ||
        (wr.pin === 6 && state.buzzerActive) ||
        (wr.pin === 5 && state.servoAngle > 5) ||
        (wr.pin === 2 && state.buttonPressed);

      ctx.save();
      ctx.strokeStyle = wr.color;
      ctx.globalAlpha = isLive ? 0.85 : 0.28;
      ctx.lineWidth = isLive ? 2.4 : 1.4;
      ctx.beginPath();
      ctx.moveTo(startPt.x, startPt.y);
      const midX = (startPt.x + wr.target.x) / 2;
      ctx.bezierCurveTo(midX, startPt.y, midX, wr.target.y, wr.target.x, wr.target.y);
      ctx.stroke();
      ctx.restore();
    });
  }

  ctx.restore();
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

/**
 * ============================================================================
 * MAIN REACT COMPONENT: EMBEDLAB STUDIO VIRTUAL LAB
 * ============================================================================
 */
export default function App() {
  // Persistent Theme & Smartboard Mode
  const [themeKey, setThemeKey] = useState(() => {
    try {
      const saved = localStorage.getItem('embedlab_theme');
      return saved && EMBED_THEMES[saved] ? saved : 'cyanDark';
    } catch {
      return 'cyanDark';
    }
  });

  const [smartboardMode, setSmartboardMode] = useState(() => {
    try {
      return localStorage.getItem('embedlab_smartboard') === 'true';
    } catch {
      return false;
    }
  });

  const [showQuickBanner, setShowQuickBanner] = useState(() => {
    try {
      return localStorage.getItem('embedlab_banner_dismissed') !== 'true';
    } catch {
      return true;
    }
  });

  // Active Experiment (Start on Exp 04 so Ultrasonic Radar, LCD, LEDs & Serial are alive immediately)
  const [activeExpId, setActiveExpId] = useState('exp04');
  const [editorCode, setEditorCode] = useState(
    () => EMBED_EXPERIMENTS.find((e) => e.id === 'exp04')?.code || EMBED_EXPERIMENTS[0].code
  );
  const [compileStatus, setCompileStatus] = useState({
    ok: true,
    msg: 'Sketch compiled & uploaded to ATmega328P (1,482 bytes)'
  });

  // Live Sensor Environment Inputs
  const [distanceCm, setDistanceCm] = useState(22);
  const [tempC, setTempC] = useState(26.0);
  const [lightLdr, setLightLdr] = useState(650);
  const [potAdc, setPotAdc] = useState(512);
  const [buttonPressed, setButtonPressed] = useState(false);

  // Microcontroller Runtime State
  const [isRunning, setIsRunning] = useState(true);
  const [serialPaused, setSerialPaused] = useState(false);
  const [serialLogs, setSerialLogs] = useState([
    'EmbedLab ATmega328P Boot @ 16MHz (9600 baud)...'
  ]);
  const [soundOn, setSoundOn] = useState(false);

  // Hardware Visual Output Snapshot
  const [hwVisual, setHwVisual] = useState({
    digitalOut: { 8: 0, 9: 0, 10: 1 },
    pwmOut: {},
    lcd0: 'Dist: 22 cm     ',
    lcd1: 'ALERT: TOO CLOSE',
    servoAngle: 0,
    buzzerActive: true,
    buzzerFreq: 1000,
    txBlink: false
  });

  // Responsive Mobile Tab & Instructions Modal
  const [mobileTab, setMobileTab] = useState('board'); // 'board' | 'sensors' | 'code' | 'theory'
  const [instructionsOpen, setInstructionsOpen] = useState(false);

  // Refs for Interpreter Runtime, Canvas & Audio
  const compiledRef = useRef(null);
  const envRef = useRef({});
  const hwRuntimeRef = useRef({
    digitalOut: {},
    pwmOut: {},
    lcd0: 'EmbedLab Ready  ',
    lcd1: 'ATmega328P 16MHz',
    cursorCol: 0,
    cursorRow: 0,
    servoAngle: 0,
    buzzerActive: false,
    buzzerFreq: 880,
    nextDelayMs: 250,
    serialBuffer: ''
  });
  const sensorsRef = useRef({
    distanceCm: 22,
    tempC: 26.0,
    lightLdr: 650,
    potAdc: 512,
    buttonPressed: false
  });
  const smoothServoRef = useRef(0);
  const canvasRef = useRef(null);
  const canvasWrapRef = useRef(null);
  const buttonHitboxRef = useRef(null);
  const serialEndRef = useRef(null);
  const audioRef = useRef(null);

  if (!audioRef.current) {
    audioRef.current = new PiezoAudioSynth();
  }

  // Keep sensor refs synced for real-time C loop execution
  useEffect(() => {
    sensorsRef.current = {
      distanceCm,
      tempC,
      lightLdr,
      potAdc,
      buttonPressed
    };
  }, [distanceCm, tempC, lightLdr, potAdc, buttonPressed]);

  useEffect(() => {
    try {
      localStorage.setItem('embedlab_theme', themeKey);
    } catch {
      // Ignore storage errors
    }
  }, [themeKey]);

  useEffect(() => {
    try {
      localStorage.setItem('embedlab_smartboard', String(smartboardMode));
    } catch {
      // Ignore storage errors
    }
  }, [smartboardMode]);

  useEffect(() => {
    audioRef.current?.update(soundOn, hwVisual.buzzerActive, hwVisual.buzzerFreq, isRunning);
  }, [soundOn, hwVisual.buzzerActive, hwVisual.buzzerFreq, isRunning]);

  useEffect(() => {
    return () => audioRef.current?.dispose();
  }, []);

  // Auto-scroll Serial Monitor
  useEffect(() => {
    if (!serialPaused && serialEndRef.current) {
      serialEndRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [serialLogs, serialPaused]);

  const theme = EMBED_THEMES[themeKey] || EMBED_THEMES.cyanDark;

  const activeExp = useMemo(
    () => EMBED_EXPERIMENTS.find((e) => e.id === activeExpId) || EMBED_EXPERIMENTS[3],
    [activeExpId]
  );

  // Compile & Upload Embedded C Sketch into Virtual Microcontroller
  const uploadAndRunCode = useCallback((sourceCode) => {
    try {
      const ast = compileEmbeddedSketch(sourceCode);
      compiledRef.current = ast;
      envRef.current = {};
      hwRuntimeRef.current = {
        digitalOut: {},
        pwmOut: {},
        lcd0: '                ',
        lcd1: '                ',
        cursorCol: 0,
        cursorRow: 0,
        servoAngle: 0,
        buzzerActive: false,
        buzzerFreq: 880,
        nextDelayMs: 240,
        serialBuffer: ''
      };

      const pendingLines = [];
      const bridge = createHwBridge(hwRuntimeRef, sensorsRef, pendingLines);
      executeStatements(ast.globals, envRef.current, bridge);
      executeStatements(ast.setup, envRef.current, bridge);

      const byteSize = Math.max(412, sourceCode.length * 2);
      setCompileStatus({
        ok: true,
        msg: `Uploaded to ATmega328P (${byteSize} bytes flash)`
      });
      setSerialLogs((prev) => [
        ...prev.slice(-30),
        `--- Upload OK (${byteSize}B) | Running void loop() ---`,
        ...pendingLines
      ]);
      setIsRunning(true);
    } catch (err) {
      setCompileStatus({
        ok: false,
        msg: err.message || 'Syntax error in Embedded C sketch'
      });
    }
  }, []);

  // Initial compilation on mount
  useEffect(() => {
    uploadAndRunCode(editorCode);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Select a Syllabus Experiment
  const selectExperiment = useCallback(
    (expId) => {
      const exp = EMBED_EXPERIMENTS.find((e) => e.id === expId) || EMBED_EXPERIMENTS[0];
      setActiveExpId(exp.id);
      setEditorCode(exp.code);
      setDistanceCm(exp.defaults.distance);
      setTempC(exp.defaults.temp);
      setLightLdr(exp.defaults.light);
      setPotAdc(exp.defaults.pot);
      setButtonPressed(exp.defaults.button);
      setSerialLogs([`Loaded ${exp.title} @ 9600 baud`]);
      uploadAndRunCode(exp.code);
    },
    [uploadAndRunCode]
  );

  // Execute void loop() periodically according to sketch delay()
  useEffect(() => {
    if (!isRunning) return;
    let timerId = 0;
    let cancelled = false;

    const tickLoop = () => {
      if (cancelled) return;
      const ast = compiledRef.current;
      if (ast) {
        const pendingLines = [];
        const bridge = createHwBridge(hwRuntimeRef, sensorsRef, pendingLines);
        executeStatements(ast.loop, envRef.current, bridge);

        const rt = hwRuntimeRef.current;
        const hadTx = pendingLines.length > 0;
        if (hadTx && !serialPaused) {
          setSerialLogs((prev) => [...prev.slice(-45), ...pendingLines]);
        }

        setHwVisual({
          digitalOut: { ...rt.digitalOut },
          pwmOut: { ...rt.pwmOut },
          lcd0: rt.lcd0,
          lcd1: rt.lcd1,
          servoAngle: rt.servoAngle,
          buzzerActive: rt.buzzerActive,
          buzzerFreq: rt.buzzerFreq,
          txBlink: hadTx
        });
      }

      const nextMs = Math.min(1200, Math.max(120, hwRuntimeRef.current.nextDelayMs || 240));
      timerId = window.setTimeout(tickLoop, nextMs);
    };

    tickLoop();
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [isRunning, serialPaused]);

  /**
   * ==========================================================================
   * 60FPS HIGH-DPI HARDWARE BOARD RENDER LOOP
   * ==========================================================================
   */
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let animPhase = 0;

    const render = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      if (isRunning) {
        animPhase += dt;
      }

      // Smoothly interpolate servo horn angle
      const targetAngle = hwVisual.servoAngle || 0;
      smoothServoRef.current += (targetAngle - smoothServoRef.current) * Math.min(1, dt * 10);

      const canvas = canvasRef.current;
      const wrap = canvasWrapRef.current;
      if (canvas && wrap) {
        const rect = wrap.getBoundingClientRect();
        const width = Math.max(260, Math.floor(rect.width));
        const height = Math.max(220, Math.floor(rect.height));
        const dpr = Math.min(2, window.devicePixelRatio || 1);

        if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
          canvas.width = width * dpr;
          canvas.height = height * dpr;
        }

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.save();
          ctx.scale(dpr, dpr);
          drawHardwareCanvas(
            ctx,
            width,
            height,
            {
              digitalOut: hwVisual.digitalOut,
              pwmOut: hwVisual.pwmOut,
              lcd0: hwVisual.lcd0,
              lcd1: hwVisual.lcd1,
              servoAngle: smoothServoRef.current,
              buzzerActive: hwVisual.buzzerActive,
              txBlink: hwVisual.txBlink,
              distanceCm,
              buttonPressed,
              activePins: activeExp.activePins,
              animPhase,
              buttonHitboxRef
            },
            theme,
            smartboardMode
          );
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [
    theme,
    smartboardMode,
    isRunning,
    hwVisual,
    distanceCm,
    buttonPressed,
    activeExp.activePins
  ]);

  // Direct Canvas Click/Tap on Tactile Push Button (D2)
  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const hit = buttonHitboxRef.current;
    if (!canvas || !hit) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    if (x >= hit.x && x <= hit.x + hit.w && y >= hit.y && y <= hit.y + hit.h) {
      setButtonPressed((b) => !b);
    }
  };

  const dismissBanner = () => {
    setShowQuickBanner(false);
    try {
      localStorage.setItem('embedlab_banner_dismissed', 'true');
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div
      style={{
        backgroundColor: theme.bg,
        color: theme.text
      }}
      className="h-dvh w-screen overflow-hidden flex flex-col font-sans select-none"
    >
      {/* ====================================================================
          TOP HEADER BAR (BRAND, RUN/RESET/UPLOAD, SMARTBOARD, THEMES, GUIDE)
      ==================================================================== */}
      <header
        style={{
          backgroundColor: theme.panel,
          borderColor: theme.border
        }}
        className="h-13 shrink-0 border-b px-2.5 sm:px-4 flex items-center justify-between gap-2 overflow-hidden"
      >
        {/* Brand Identity */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent
            }}
            className="w-8 h-8 rounded-lg border flex items-center justify-center"
          >
            <Cpu className="w-4 h-4" style={{ color: theme.accent }} />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="text-sm sm:text-base font-bold tracking-tight">EmbedLab Studio</span>
              <span
                style={{
                  backgroundColor: theme.accentSoft,
                  color: theme.accent
                }}
                className="px-1.5 py-0.2 rounded text-[10px] font-bold hidden sm:inline"
              >
                ATmega328P
              </span>
            </div>
            <div style={{ color: theme.muted }} className="text-[10.5px] hidden md:block">
              Embedded C, Microcontroller &amp; IoT Sensor Virtual Lab
            </div>
          </div>
        </div>

        {/* Microcontroller Execution Cluster */}
        <div
          style={{
            backgroundColor: theme.panelAlt,
            borderColor: theme.border
          }}
          className="flex items-center gap-1 p-1 rounded-lg border shrink-0"
        >
          <button
            type="button"
            onClick={() => setIsRunning((r) => !r)}
            style={{
              backgroundColor: isRunning ? '#16A34A' : '#D97706',
              color: '#FFFFFF'
            }}
            className="px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1"
          >
            {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isRunning ? 'RUN' : 'PAUSE'}</span>
          </button>

          <button
            type="button"
            onClick={() => uploadAndRunCode(editorCode)}
            title="Compile & Upload Embedded C Sketch to Virtual Board"
            style={{
              backgroundColor: theme.accentSoft,
              color: theme.accent
            }}
            className="px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload &amp; Run</span>
          </button>

          <button
            type="button"
            onClick={() => selectExperiment(activeExp.id)}
            title="Reset Microcontroller & Experiment Defaults"
            style={{ color: theme.text }}
            className="px-2 py-1 rounded text-[11px] font-bold hover:opacity-80 hidden sm:flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Right Controls: Smartboard Mode, Themes, Buzzer Audio, Instructions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSmartboardMode((s) => !s)}
            title="Enlarge pin labels, LCD text & Embedded C fonts for classroom smartboards"
            style={{
              backgroundColor: smartboardMode ? theme.accent : theme.panelAlt,
              borderColor: smartboardMode ? theme.accent : theme.border,
              color: smartboardMode ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text
            }}
            className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Smartboard Mode</span>
          </button>

          {/* 4 Lab Theme Swatches */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="hidden sm:flex items-center gap-1 p-1 rounded-lg border"
          >
            {Object.values(EMBED_THEMES).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeKey(t.id)}
                title={t.name}
                style={{
                  backgroundColor: t.isLight ? '#FFFFFF' : t.accent,
                  borderColor: t.isLight ? '#0284C7' : 'transparent',
                  outline: themeKey === t.id ? `2px solid ${theme.text}` : 'none'
                }}
                className="w-4 h-4 rounded-xs border transition-transform hover:scale-110"
              />
            ))}
          </div>

          {/* Web Audio Piezo Buzzer Toggle (Muted by Default) */}
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            title="Toggle Piezo Buzzer Audio"
            style={{
              backgroundColor: soundOn ? theme.accentSoft : theme.panelAlt,
              borderColor: soundOn ? theme.accent : theme.border,
              color: soundOn ? theme.accent : theme.muted
            }}
            className="p-1.5 rounded-lg border hidden sm:flex"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Built-In Lab Guide Button */}
          <button
            type="button"
            onClick={() => setInstructionsOpen(true)}
            style={{
              backgroundColor: theme.accentSoft,
              borderColor: theme.accent,
              color: theme.accent
            }}
            className="px-2.5 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1.5"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Instructions</span>
          </button>
        </div>
      </header>

      {/* ====================================================================
          MOBILE / TABLET TAB SWITCHER (<lg SCREENS ONLY)
      ==================================================================== */}
      <nav
        style={{
          backgroundColor: theme.panelAlt,
          borderColor: theme.border
        }}
        className="lg:hidden shrink-0 border-b px-2 py-1.5 grid grid-cols-4 gap-1"
      >
        {[
          { id: 'board', label: '1. Hardware Board', icon: Cpu },
          { id: 'sensors', label: '2. Sensors & Labs', icon: Sliders },
          { id: 'code', label: '3. Embedded C & Serial', icon: Code2 },
          { id: 'theory', label: '4. Theory & Pinout', icon: BookOpen }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = mobileTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              style={{
                backgroundColor: active ? theme.accent : theme.panel,
                color: active ? (theme.isLight ? '#FFFFFF' : theme.bg) : theme.text,
                borderColor: active ? theme.accent : theme.border
              }}
              className="py-1.5 px-1 rounded-md border text-[11px] font-bold flex items-center justify-center gap-1 truncate"
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ====================================================================
          MAIN 3-ZONE VIRTUAL LAB WORKSPACE
      ==================================================================== */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* ==================================================================
            ZONE 1: LEFT SENSOR ENVIRONMENT DECK + 8 SYLLABUS EXPERIMENTS
        ================================================================== */}
        <aside
          style={{
            backgroundColor: theme.panel,
            borderColor: theme.border
          }}
          className={`${
            mobileTab === 'sensors' ? 'flex w-full' : 'hidden'
          } lg:flex lg:w-80 xl:w-96 shrink-0 border-r flex-col overflow-hidden`}
        >
          {/* Live Physical Sensor Environment Sliders */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="p-3 border-b shrink-0 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: theme.accent }}>
                <Sliders className="w-3.5 h-3.5" />
                <span>Live Sensor Environment</span>
              </div>
              <button
                type="button"
                onClick={() => setButtonPressed((b) => !b)}
                style={{
                  backgroundColor: buttonPressed ? '#10B981' : theme.panel,
                  borderColor: buttonPressed ? '#10B981' : theme.border,
                  color: buttonPressed ? '#FFFFFF' : theme.text
                }}
                className="px-2 py-0.5 rounded border text-[10.5px] font-mono font-bold"
              >
                Push Button D2: {buttonPressed ? 'HIGH (1)' : 'LOW (0)'}
              </button>
            </div>

            {/* 1. Obstacle Distance (HC-SR04) */}
            <div className="space-y-0.5 text-xs">
              <div className="flex justify-between font-semibold">
                <span className="flex items-center gap-1">
                  <Radio className="w-3.5 h-3.5" style={{ color: theme.accentAlt }} />
                  <span>Obstacle Distance</span>
                </span>
                <span style={{ color: theme.accentAlt }} className="font-mono font-bold tabular-nums">
                  {distanceCm} cm
                </span>
              </div>
              <input
                type="range"
                min="2"
                max="200"
                step="1"
                value={distanceCm}
                onChange={(e) => setDistanceCm(parseInt(e.target.value, 10))}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>

            {/* 2. Ambient Temperature (A1) */}
            <div className="space-y-0.5 text-xs">
              <div className="flex justify-between font-semibold">
                <span className="flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5" style={{ color: '#F97316' }} />
                  <span>Ambient Temp (A1)</span>
                </span>
                <span style={{ color: '#F97316' }} className="font-mono font-bold tabular-nums">
                  {tempC.toFixed(1)} °C
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="50"
                step="0.5"
                value={tempC}
                onChange={(e) => setTempC(parseFloat(e.target.value))}
                className="w-full accent-orange-400 cursor-pointer"
              />
            </div>

            {/* 3. Light Level / LDR (A2) */}
            <div className="space-y-0.5 text-xs">
              <div className="flex justify-between font-semibold">
                <span className="flex items-center gap-1">
                  <Sun className="w-3.5 h-3.5" style={{ color: '#FACC15' }} />
                  <span>Light Level / LDR (A2)</span>
                </span>
                <span style={{ color: '#FACC15' }} className="font-mono font-bold tabular-nums">
                  {lightLdr} / 1023
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1023"
                step="5"
                value={lightLdr}
                onChange={(e) => setLightLdr(parseInt(e.target.value, 10))}
                className="w-full accent-amber-400 cursor-pointer"
              />
            </div>

            {/* 4. Potentiometer Analog Input (A0) */}
            <div className="space-y-0.5 text-xs">
              <div className="flex justify-between font-semibold">
                <span className="flex items-center gap-1">
                  <Gauge className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                  <span>Potentiometer (A0)</span>
                </span>
                <span style={{ color: theme.accent }} className="font-mono font-bold tabular-nums">
                  {potAdc} ({((potAdc * 5) / 1023).toFixed(2)}V)
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1023"
                step="5"
                value={potAdc}
                onChange={(e) => setPotAdc(parseInt(e.target.value, 10))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>
          </div>

          {/* 8 Pre-Built Embedded & IoT Syllabus Lab Experiments */}
          <div
            style={{ borderColor: theme.border, color: theme.muted }}
            className="px-3 py-1.5 border-b text-[10.5px] font-bold flex items-center justify-between shrink-0"
          >
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" style={{ color: theme.accent }} />
              <span>EMBEDDED &amp; IOT LABS (8)</span>
            </span>
            <span>4 UNITS</span>
          </div>

          <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
            {EMBED_EXPERIMENTS.map((exp, idx) => {
              const isSelected = exp.id === activeExpId;
              const showUnitHeader =
                idx === 0 || EMBED_EXPERIMENTS[idx - 1].unit !== exp.unit;
              return (
                <React.Fragment key={exp.id}>
                  {showUnitHeader && (
                    <div
                      style={{ color: theme.accent }}
                      className="text-[10.5px] font-extrabold uppercase tracking-wider pt-1 px-1"
                    >
                      {exp.unit}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      selectExperiment(exp.id);
                      setMobileTab('board');
                    }}
                    style={{
                      backgroundColor: isSelected ? theme.accentSoft : theme.panelAlt,
                      borderColor: isSelected ? theme.accent : theme.border,
                      color: isSelected ? theme.accent : theme.text
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl border transition-colors flex items-center justify-between gap-2"
                  >
                    <span className="text-xs font-bold leading-snug">{exp.title}</span>
                    {isSelected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        </aside>

        {/* ==================================================================
            ZONE 2: CENTER HIGH-DPI HARDWARE CANVAS + LIVE SERIAL MONITOR
        ================================================================== */}
        <main
          className={`${
            mobileTab === 'board' ? 'flex' : 'hidden'
          } lg:flex flex-1 flex-col min-w-0 min-h-0 overflow-hidden`}
        >
          {/* Active Lab Status Bar */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className="shrink-0 border-b px-3 py-1.5 flex items-center justify-between gap-2 text-xs"
          >
            <div className="font-bold truncate" style={{ color: theme.accent }}>
              {activeExp.title}
            </div>
            <div style={{ color: theme.muted }} className="font-mono text-[10.5px] shrink-0">
              Click D2 button on board or adjust sensors
            </div>
          </div>

          {/* 60fps High-DPI Microcontroller & Breadboard Canvas */}
          <div
            ref={canvasWrapRef}
            onClick={handleCanvasClick}
            className="relative flex-1 min-h-0 overflow-hidden cursor-pointer"
          >
            <canvas ref={canvasRef} className="w-full h-full block" />

            {/* Dismissible Classroom Quick-Start Banner */}
            {showQuickBanner && (
              <div
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.accent
                }}
                className="absolute top-3 left-3 right-3 sm:right-auto sm:max-w-xl px-3 py-2 rounded-xl border shadow-lg flex items-center justify-between gap-2 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Zap className="w-4 h-4 shrink-0" style={{ color: theme.accent }} />
                  <span className="truncate">
                    Move <strong>Obstacle Distance</strong> or edit{' '}
                    <strong>if (distance &lt; 25)</strong> in Embedded C &amp; click{' '}
                    <strong>Upload &amp; Run</strong>!
                  </span>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    dismissBanner();
                  }}
                  style={{ color: theme.muted }}
                  className="p-1 rounded hover:opacity-80 shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Live Serial Monitor (9600 Baud) — Visible on Desktop Bottom */}
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className="hidden lg:flex h-40 shrink-0 border-t flex-col overflow-hidden"
          >
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="h-8 shrink-0 border-b px-3 flex items-center justify-between text-[11px]"
            >
              <div className="flex items-center gap-2 font-bold">
                <Terminal className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                <span>Serial Monitor</span>
                <span
                  style={{
                    backgroundColor: theme.accentSoft,
                    color: theme.accent
                  }}
                  className="px-1.5 py-0.2 rounded font-mono text-[10px]"
                >
                  9600 baud
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSerialPaused((p) => !p)}
                  style={{
                    backgroundColor: theme.panel,
                    borderColor: theme.border,
                    color: theme.text
                  }}
                  className="px-2 py-0.5 rounded border text-[10.5px] font-bold"
                >
                  {serialPaused ? 'Resume' : 'Pause'}
                </button>
                <button
                  type="button"
                  onClick={() => setSerialLogs([])}
                  style={{
                    backgroundColor: theme.panel,
                    borderColor: theme.border,
                    color: theme.muted
                  }}
                  className="px-2 py-0.5 rounded border text-[10.5px] font-bold"
                >
                  Clear
                </button>
              </div>
            </div>

            <div
              style={{ backgroundColor: theme.bg }}
              className={`flex-1 overflow-y-auto px-3 py-2 font-mono space-y-0.5 select-text ${
                smartboardMode ? 'text-xs' : 'text-[11px]'
              }`}
            >
              {serialLogs.map((line, i) => (
                <div key={`${i}-${line.slice(0, 12)}`} style={{ color: theme.accentAlt }}>
                  <span style={{ color: theme.muted }} className="mr-2">
                    &gt;
                  </span>
                  {line}
                </div>
              ))}
              <div ref={serialEndRef} />
            </div>
          </div>
        </main>

        {/* ==================================================================
            ZONE 3: RIGHT EDITABLE EMBEDDED C EDITOR + THEORY & PINOUT PANEL
        ================================================================== */}
        <aside
          style={{
            backgroundColor: theme.panel,
            borderColor: theme.border
          }}
          className={`${
            mobileTab === 'code' || mobileTab === 'theory' ? 'flex w-full' : 'hidden'
          } lg:flex lg:w-84 xl:w-[410px] shrink-0 border-l flex-col overflow-hidden`}
        >
          {/* Editable Embedded C Sketch Section */}
          <div
            className={`${
              mobileTab === 'theory' ? 'hidden lg:flex' : 'flex'
            } flex-1 min-h-0 flex-col overflow-hidden`}
          >
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="h-9 shrink-0 border-b px-3 flex items-center justify-between text-xs font-bold"
            >
              <div className="flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" style={{ color: theme.accent }} />
                <span>Embedded C Sketch (Editable)</span>
              </div>
              <button
                type="button"
                onClick={() => uploadAndRunCode(editorCode)}
                style={{
                  backgroundColor: theme.accent,
                  color: theme.isLight ? '#FFFFFF' : theme.bg
                }}
                className="px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1"
              >
                <Upload className="w-3 h-3" />
                <span>Upload &amp; Run</span>
              </button>
            </div>

            {/* Compile / Upload Feedback Strip */}
            <div
              style={{
                backgroundColor: compileStatus.ok
                  ? theme.accentSoft
                  : 'rgba(239, 68, 68, 0.16)',
                borderColor: theme.border,
                color: compileStatus.ok ? theme.accent : '#EF4444'
              }}
              className="px-3 py-1 border-b font-mono text-[10.5px] font-bold truncate shrink-0"
            >
              {compileStatus.ok ? '✓ ' : '✗ '}
              {compileStatus.msg}
            </div>

            {/* Editable Embedded C Code Textarea */}
            <textarea
              value={editorCode}
              onChange={(e) => setEditorCode(e.target.value)}
              spellCheck={false}
              aria-label="Embedded C Code Editor"
              style={{
                backgroundColor: theme.bg,
                color: theme.text
              }}
              className={`flex-1 w-full p-3 font-mono leading-relaxed resize-none focus:outline-none select-text ${
                smartboardMode ? 'text-xs' : 'text-[11.5px]'
              }`}
            />

            {/* Mobile Serial Monitor inside Tab 3 */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="lg:hidden h-36 shrink-0 border-t flex flex-col overflow-hidden"
            >
              <div
                style={{ borderColor: theme.border }}
                className="px-3 py-1 border-b flex items-center justify-between text-[11px] font-bold"
              >
                <span>Serial Monitor (9600 baud)</span>
                <button
                  type="button"
                  onClick={() => setSerialLogs([])}
                  style={{ color: theme.muted }}
                  className="text-[10px]"
                >
                  Clear
                </button>
              </div>
              <div
                style={{ backgroundColor: theme.bg }}
                className="flex-1 overflow-y-auto px-3 py-1.5 font-mono text-[11px] space-y-0.5 select-text"
              >
                {serialLogs.slice(-15).map((line, idx) => (
                  <div key={`${idx}-${line.slice(0, 10)}`} style={{ color: theme.accentAlt }}>
                    &gt; {line}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* "How It Works, Pinout & Formulas" Panel */}
          <div
            style={{
              backgroundColor: theme.panelAlt,
              borderColor: theme.border
            }}
            className={`${
              mobileTab === 'code' ? 'hidden lg:flex' : 'flex'
            } lg:h-64 shrink-0 border-t flex-col overflow-hidden`}
          >
            <div
              style={{ borderColor: theme.border }}
              className="h-8 shrink-0 border-b px-3 flex items-center justify-between text-xs font-bold"
            >
              <span className="flex items-center gap-1.5" style={{ color: theme.accent }}>
                <BookOpen className="w-3.5 h-3.5" />
                <span>How It Works, Pinout &amp; Formulas</span>
              </span>
              <span className="font-mono text-[10px]" style={{ color: theme.muted }}>
                {activeExp.id.toUpperCase()}
              </span>
            </div>

            <div
              className={`flex-1 overflow-y-auto p-3 space-y-2.5 ${
                smartboardMode ? 'text-xs' : 'text-[11px]'
              }`}
            >
              <p style={{ color: theme.muted }} className="leading-relaxed">
                {activeExp.theory}
              </p>

              {/* Hardware Pin Mapping Table */}
              <div
                style={{
                  backgroundColor: theme.bg,
                  borderColor: theme.border
                }}
                className="rounded-lg border overflow-hidden font-mono"
              >
                <div
                  style={{
                    backgroundColor: theme.panel,
                    borderColor: theme.border,
                    color: theme.muted
                  }}
                  className="px-2.5 py-1 border-b text-[10px] font-sans font-bold"
                >
                  HARDWARE PIN MAPPING
                </div>
                <div className="divide-y" style={{ borderColor: theme.border }}>
                  {activeExp.pinout.map((row) => (
                    <div
                      key={row.pin}
                      style={{ borderColor: theme.border }}
                      className="px-2.5 py-1 flex items-center justify-between gap-2 text-[10.5px]"
                    >
                      <span style={{ color: theme.accent }} className="font-bold">
                        {row.pin}
                      </span>
                      <span className="truncate">{row.component}</span>
                      <span style={{ color: theme.muted }} className="shrink-0">
                        {row.mode}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Engineering Conversion Formulas */}
              <div
                style={{
                  backgroundColor: theme.bg,
                  borderColor: theme.border
                }}
                className="p-2.5 rounded-lg border font-mono text-[10.5px] space-y-1"
              >
                <div style={{ color: theme.muted }} className="font-sans font-bold text-[10px]">
                  EMBEDDED CONVERSION FORMULAS
                </div>
                {activeExp.formulas.map((f) => (
                  <div key={f} className="font-bold">
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* ====================================================================
          BUILT-IN "? INSTRUCTIONS / LAB GUIDE" MODAL
      ==================================================================== */}
      {instructionsOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
          <div
            style={{
              backgroundColor: theme.panel,
              borderColor: theme.border
            }}
            className="w-full max-w-2xl max-h-[88dvh] rounded-2xl border shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="px-4 py-3 border-b flex items-center justify-between shrink-0"
            >
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5" style={{ color: theme.accent }} />
                <span className="text-sm sm:text-base font-bold">
                  EmbedLab Studio — Teacher &amp; Student Lab Guide
                </span>
              </div>
              <button
                type="button"
                onClick={() => setInstructionsOpen(false)}
                style={{
                  backgroundColor: theme.panel,
                  borderColor: theme.border,
                  color: theme.text
                }}
                className="p-1.5 rounded-lg border"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3 text-xs sm:text-sm leading-relaxed">
              {[
                {
                  title: '1. Select Any of the 8 Embedded & IoT Syllabus Experiments',
                  body: 'Pick an experiment from the left Syllabus list (or tap "2. Sensors & Labs" on mobile) covering Digital I/O, Push-Button Latches, 10-Bit ADC to PWM Dimming, HC-SR04 Ultrasonic Radar, LM35 Thermometer on 16×2 LCD, LDR Street Light, SG90 Servo Toll Gate, and Smart Home IoT.'
                },
                {
                  title: '2. Vary Real-World Sensor Sliders & Click the D2 Push Button',
                  body: 'Drag Obstacle Distance (2–200 cm), Ambient Temp (0–50°C), Light Level / LDR (0–1023), or Potentiometer (0–1023) in the left panel—or click/tap the red Push Button directly on the virtual breadboard—to watch the ATmega328P react live.'
                },
                {
                  title: '3. Edit Embedded C Thresholds & Click "Upload & Run"',
                  body: 'Modify any threshold, angle, or delay inside the Embedded C editor (such as changing "if (distance < 25)" to "if (distance < 55)" or "servo.write(90)" to "servo.write(140)") and click "Upload & Run" to flash your updated sketch onto the virtual board.'
                },
                {
                  title: '4. Inspect the 16×2 LCD & 9600-Baud Serial Monitor',
                  body: 'Watch real-time characters update on the backlit 16×2 LCD module and monitor live UART telemetry messages streaming in the Serial Monitor console.'
                },
                {
                  title: '5. Classroom Smartboard Mode & Daylight Theme',
                  body: 'Click "Smartboard Mode" in the top bar to enlarge microcontroller pin labels, LCD text, and Embedded C fonts, and select the white swatch for "Classroom Whiteboard Light" on bright projectors.'
                }
              ].map((item) => (
                <div
                  key={item.title}
                  style={{
                    backgroundColor: theme.panelAlt,
                    borderColor: theme.border
                  }}
                  className="p-3.5 rounded-xl border space-y-1"
                >
                  <div className="font-bold" style={{ color: theme.accent }}>
                    {item.title}
                  </div>
                  <p style={{ color: theme.muted }}>{item.body}</p>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div
              style={{
                backgroundColor: theme.panelAlt,
                borderColor: theme.border
              }}
              className="px-4 py-3 border-t flex items-center justify-between shrink-0"
            >
              <div style={{ color: theme.muted }} className="text-xs flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5" />
                <span>Responsive across Phones, Laptops &amp; Classroom Smartboards</span>
              </div>
              <button
                type="button"
                onClick={() => setInstructionsOpen(false)}
                style={{
                  backgroundColor: theme.accent,
                  color: theme.isLight ? '#FFFFFF' : theme.bg
                }}
                className="px-4 py-2 rounded-lg text-xs font-bold"
              >
                Start Embedded Lab
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * ============================================================================
 * HARDWARE BRIDGE FOR EMBEDDED C BUILT-IN FUNCTIONS
 * ============================================================================
 */
function createHwBridge(hwRuntimeRef, sensorsRef, pendingLines) {
  const formatVal = (v) => {
    if (typeof v === 'number') {
      return Number.isInteger(v) ? String(v) : v.toFixed(1);
    }
    return String(v ?? '');
  };

  return {
    callFunction(fnName, args) {
      const rt = hwRuntimeRef.current;
      const sens = sensorsRef.current;

      switch (fnName) {
        case 'pinMode':
          return 0;

        case 'digitalWrite': {
          const pin = Number(args[0]);
          const val = Number(args[1]) > 0 ? 1 : 0;
          rt.digitalOut[pin] = val;
          delete rt.pwmOut[pin];
          return 0;
        }

        case 'digitalRead': {
          const pin = Number(args[0]);
          if (pin === 2) return sens.buttonPressed ? 1 : 0;
          return rt.digitalOut[pin] ? 1 : 0;
        }

        case 'analogRead': {
          const pin = Number(args[0]);
          if (pin === 14 || pin === 0) return sens.potAdc;
          if (pin === 15 || pin === 1) return Math.round((sens.tempC / 100) * 1023 / 5);
          if (pin === 16 || pin === 2) return sens.lightLdr;
          return sens.potAdc;
        }

        case 'analogWrite': {
          const pin = Number(args[0]);
          const pwm = Math.max(0, Math.min(255, Math.round(Number(args[1]) || 0)));
          rt.pwmOut[pin] = pwm;
          rt.digitalOut[pin] = pwm > 0 ? 1 : 0;
          return 0;
        }

        case 'pulseIn': {
          // Echo duration in microseconds for HC-SR04 (distance = duration * 0.034 / 2)
          return Math.round((sens.distanceCm * 2) / 0.034);
        }

        case 'map': {
          const x = Number(args[0]) || 0;
          const inMin = Number(args[1]) || 0;
          const inMax = Number(args[2]) || 1023;
          const outMin = Number(args[3]) || 0;
          const outMax = Number(args[4]) || 255;
          if (inMax === inMin) return outMin;
          return Math.round(((x - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin);
        }

        case 'constrain': {
          const x = Number(args[0]) || 0;
          const lo = Number(args[1]) || 0;
          const hi = Number(args[2]) || 255;
          return Math.max(lo, Math.min(hi, x));
        }

        case 'delay': {
          rt.nextDelayMs = Number(args[0]) || 240;
          return 0;
        }

        case 'Serial.begin':
          return 0;

        case 'Serial.print': {
          rt.serialBuffer += formatVal(args[0]);
          return 0;
        }

        case 'Serial.println': {
          const line = rt.serialBuffer + formatVal(args[0]);
          rt.serialBuffer = '';
          if (line.trim().length > 0) {
            pendingLines.push(line);
          }
          return 0;
        }

        case 'lcd.begin':
          return 0;

        case 'lcd.clear': {
          rt.lcd0 = '                ';
          rt.lcd1 = '                ';
          rt.cursorCol = 0;
          rt.cursorRow = 0;
          return 0;
        }

        case 'lcd.setCursor': {
          rt.cursorCol = Math.max(0, Math.min(15, Math.round(Number(args[0]) || 0)));
          rt.cursorRow = Math.max(0, Math.min(1, Math.round(Number(args[1]) || 0)));
          return 0;
        }

        case 'lcd.print': {
          const str = formatVal(args[0]);
          const rowKey = rt.cursorRow === 0 ? 'lcd0' : 'lcd1';
          const chars = (rt[rowKey] || '                ').padEnd(16, ' ').split('');
          for (let c = 0; c < str.length && rt.cursorCol + c < 16; c++) {
            chars[rt.cursorCol + c] = str[c];
          }
          rt.cursorCol = Math.min(16, rt.cursorCol + str.length);
          rt[rowKey] = chars.join('');
          return 0;
        }

        case 'servo.attach':
          return 0;

        case 'servo.write': {
          rt.servoAngle = Math.max(0, Math.min(180, Number(args[0]) || 0));
          return 0;
        }

        case 'tone': {
          rt.buzzerActive = true;
          rt.buzzerFreq = Number(args[1]) || 880;
          return 0;
        }

        case 'noTone': {
          rt.buzzerActive = false;
          return 0;
        }

        default:
          return 0;
      }
    }
  };
}