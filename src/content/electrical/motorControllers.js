const motorControllers = {
  id: 'motor-controllers',
  title: 'Motor Controllers',
  description: 'PWM vs CAN control, common FRC motor controllers, current limiting, and motor compatibility.',
  blocks: [
    {
      type: 'text',
      html: `
        <h2>What Does a Motor Controller Do?</h2>
        <p>A motor controller sits between the power distribution board and the motor. It receives a low-power command signal from the roboRIO and uses that to control a high-power switch (typically FETs) that delivers the right amount of battery voltage and current to the motor. Think of it as a digital throttle: the roboRIO says "go 75%", the motor controller converts 12V battery power into 75% power delivery to the motor.</p>
        <p>Motor controllers also provide critical protection features: current limiting, thermal shutdown, and soft-start ramp rates that prevent mechanical damage from instantaneous full-power commands.</p>
        <h2>PWM vs. CAN Control</h2>
        <p>Motor controllers can receive commands from the roboRIO through two different interfaces:</p>
        <h3>PWM (Pulse Width Modulation)</h3>
        <p>A simple analog-like signal: the roboRIO outputs a pulse with a width between 1 ms (full reverse) and 2 ms (full forward), with 1.5 ms as neutral. PWM uses a 3-pin connector (signal, +5V, ground) and requires one PWM port per motor controller. It is simple and reliable but provides <strong>no feedback</strong> — the roboRIO cannot read current draw, motor velocity, or fault status over PWM.</p>
        <h3>CAN Bus</h3>
        <p>A differential serial bus where all devices share two wires (CANH and CANL). Each device has a unique ID number (0–62). Over CAN, the roboRIO can send commands <em>and</em> receive detailed telemetry: motor velocity, supply current, temperature, fault flags, and more. CAN-capable motor controllers are strongly preferred for any mechanism where feedback control (PID) is needed.</p>
      `,
    },
    {
      type: 'table',
      headers: ['Feature', 'PWM', 'CAN'],
      rows: [
        ['Wiring', '3-pin PWM cable per controller', 'Shared 2-wire bus (daisy-chain)'],
        ['Command type', 'Duty cycle (−1.0 to +1.0)', 'Duty cycle, velocity, position, current'],
        ['Feedback to roboRIO', 'None', 'Velocity, current, temp, faults'],
        ['Closed-loop control', 'Only in roboRIO', 'On-board (runs on controller)'],
        ['Complexity', 'Low', 'Medium (requires unique IDs)'],
        ['Best for', 'Simple mechanisms, low priority', 'Drive, arms, shooters — anything with PID'],
      ],
    },
    {
      type: 'quiz',
      id: 'elec-mc-q1',
      question: 'Your team is building a shooter flywheel that needs to hold a precise RPM using a PID loop. Should you use PWM or CAN control, and why?',
      options: [
        'PWM — it is simpler and more reliable',
        'CAN — it provides velocity feedback needed to run PID on the motor controller itself',
        'PWM — it has a faster update rate than CAN',
        'CAN — it uses fewer wires than PWM',
      ],
      correctIndex: 1,
      explanation: 'CAN is the right choice here. A flywheel PID loop requires velocity feedback, which PWM cannot provide. With CAN, you can run a velocity PID loop directly on the motor controller (e.g., Spark MAX\'s built-in PID), which runs at 1 kHz and is not affected by roboRIO loop timing. PWM\'s simplicity advantage disappears when feedback control is required.',
    },
    {
      type: 'text',
      html: `
        <h2>Common FRC Motor Controllers</h2>
        <h3>REV Spark MAX</h3>
        <p>Required for NEO and NEO 550 motors (brushless). Supports both PWM and CAN. Built-in PID, current limiting, and motor temperature monitoring via the NEO's temperature sensor. Widely used and well-documented.</p>
        <h3>CTRE Talon FX (Kraken X60, Falcon 500)</h3>
        <p>An integrated motor + controller unit — the Talon FX controller is built into the motor housing. CAN-only in advanced modes. Extremely capable for drive trains and high-performance mechanisms. Part of CTRE's Phoenix 6 API.</p>
        <h3>CTRE Victor SPX</h3>
        <p>A lower-cost CAN or PWM controller for brushed DC motors. Good for auxiliary mechanisms where full telemetry is not needed. Cannot drive brushless motors.</p>
        <h3>REV Spark Flex</h3>
        <p>A newer REV controller that is more mechanically flexible than the Spark MAX, designed for tighter packaging. Compatible with NEO Vortex motors.</p>
      `,
    },
    {
      type: 'table',
      headers: ['Controller', 'Motor Type', 'Interface', 'On-board PID', 'Notes'],
      rows: [
        ['Spark MAX', 'Brushless (NEO, NEO 550)', 'PWM or CAN', 'Yes (CAN)', 'Required for NEO motors'],
        ['Talon FX', 'Brushless (Falcon 500, Kraken)', 'CAN', 'Yes', 'Motor + controller integrated'],
        ['Victor SPX', 'Brushed DC', 'PWM or CAN', 'Yes (CAN)', 'Budget-friendly auxiliary'],
        ['Spark Flex', 'Brushless (NEO Vortex)', 'PWM or CAN', 'Yes (CAN)', 'Compact form factor'],
      ],
    },
    {
      type: 'gallery',
      images: [
        {
          src: 'https://docs.wpilib.org/en/stable/_images/spark-max-motor-controller.png',
          alt: 'REV SPARK MAX motor controller',
          caption: 'REV SPARK MAX',
        },
        {
          src: 'https://docs.wpilib.org/en/stable/_images/spark-flex.png',
          alt: 'REV SPARK Flex motor controller',
          caption: 'REV SPARK Flex',
        },
        {
          src: 'https://docs.wpilib.org/en/stable/_images/talonfx.png',
          alt: 'CTRE Talon FX (Falcon 500 / Kraken X60)',
          caption: 'CTRE Talon FX',
        },
        {
          src: 'https://docs.wpilib.org/en/stable/_images/victor-spx-motor-controller.png',
          alt: 'CTRE Victor SPX motor controller',
          caption: 'CTRE Victor SPX',
        },
      ],
    },
    {
      type: 'quiz',
      id: 'elec-mc-q2',
      question: 'A team purchases a set of NEO motors for their drivetrain. Which motor controller must they use?',
      options: [
        'Talon FX — it is the most capable FRC controller',
        'Victor SPX — it works with any motor',
        'Spark MAX — it is required for NEO brushless motors',
        'Any controller — NEO motors work with all FRC controllers',
      ],
      correctIndex: 2,
      explanation: 'NEO motors are brushless and require a motor controller that supports brushless control with the correct commutation scheme. The REV Spark MAX (and Spark Flex) are the only FRC-legal controllers designed for NEO motors. Plugging a NEO into a brushed motor controller like a Victor SPX would not work and could damage the motor.',
    },
    {
      type: 'text',
      html: `
        <h2>Current Limiting</h2>
        <p>Modern CAN motor controllers support configurable current limits in software. There are two types:</p>
        <ul>
          <li><strong>Supply current limit</strong> — limits current drawn from the battery. Helps prevent brownouts.</li>
          <li><strong>Stator current limit</strong> (Talon FX only) — limits current through the motor windings. More directly controls torque output and prevents heat buildup in the motor.</li>
        </ul>
        <p>Setting current limits is not optional — it is part of a responsible electrical design. For drivetrain motors, a supply current limit of 40–60 A per motor is common. Leaving limits unconfigured means a stalled motor can draw 300+ A, which will trip breakers, cause brownouts, and cook motors.</p>
      `,
    },
    {
      type: 'callout',
      variant: 'tip',
      html: '<strong>Default current limits in code:</strong> Always set current limits as early as possible in your robot code — ideally in the motor controller\'s configuration object at startup. Do not rely on hardware breakers alone to protect against stall conditions.',
    },
    {
      type: 'quiz',
      id: 'elec-mc-q3',
      question: 'Why is it important to configure software current limits on motor controllers even though each PDP port already has a hardware breaker?',
      options: [
        'Software limits are faster to respond than hardware breakers and prevent brownouts before they occur',
        'Hardware breakers do not work if the wiring is incorrect',
        'The FRC rules require current limits for all mechanisms',
        'Software limits save battery power by reducing current consumption at all times',
      ],
      correctIndex: 0,
      explanation: 'Hardware breakers are thermal devices — they trip after sustained overcurrent, which can take seconds. By that time, a brownout may have already occurred, motors may have overheated, and breakers may have nuisance-tripped. Software current limits react in milliseconds and can prevent the spike from ever reaching damaging levels. They are a proactive protection layer, not a backup.',
    },
  ],
}

export default motorControllers
