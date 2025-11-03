#include <Servo.h>
Servo servo1;

const int trigPin = 12;
const int echoPin = 11;
const int potPin = A0;

long duration;
int distance = 0;
int fsoil = 0;

int maxDryValue = 1;       // threshold to decide wet/dry (change if needed)
int Ultra_Distance = 15;   // ultrasonic distance limit in cm

void setup() {
  Serial.begin(9600);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  servo1.attach(8);
  servo1.write(90);   // servo at rest (center)
  Serial.println("Soil Sensor     Ultrasonic          Servo");
}

void loop() {

  distance = 0;

  // ultrasonic reading (average of 2 samples)
  for (int i = 0; i < 2; i++) {
    digitalWrite(trigPin, LOW);
    delayMicroseconds(5);
    digitalWrite(trigPin, HIGH);
    delayMicroseconds(10);
    digitalWrite(trigPin, LOW);

    duration = pulseIn(echoPin, HIGH);
    distance += duration * 0.034 / 2;
    delay(10);
  }

  distance /= 2;

  // CONDITION 1: No waste detected → servo stays at rest
  if (distance > Ultra_Distance || distance <= 1) {
    Serial.println("No waste detected → Servo at REST");
    servo1.write(90);   // center
    delay(500);
    return;   // skip rest of loop
  }

  // If object is detected, check soil moisture
  delay(1000);
  fsoil = 0;

  for (int i = 0; i < 3; i++) {
    int soil = analogRead(potPin);
    fsoil += map(soil, 485, 1023, 100, 0);
    delay(75);
  }

  fsoil /= 3;

  Serial.print("Humidity: ");
  Serial.print(fsoil);
  Serial.print("%   Distance: ");
  Serial.print(distance);
  Serial.print(" cm");

  // CONDITION 2: Dry waste → move LEFT
  if (fsoil <= maxDryValue) {
    Serial.println("   ==> DRY Waste");
    servo1.write(0);   // left
  }

  // CONDITION 3: Wet waste → move RIGHT
  else {
    Serial.println("   ==> WET Waste");
    servo1.write(180); // right
  }

  delay(3000);

  // After action, return to rest
  servo1.write(90);
  delay(500);
}
