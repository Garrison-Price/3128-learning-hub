const drivetrains = {
  id: 'drivetrains',
  title: 'Drivetrains',
  description: 'Tank drive, mecanum, and swerve — tradeoffs in maneuverability, complexity, and reliability.',
  blocks: [
    {
      type: 'text',
      html: `
        <h2>Why Drivetrain Choice Matters</h2>
        <p>The drivetrain is the foundation of every FRC robot. It determines how fast you move, how well you push opponents, how precisely you can position yourself, and how much time and weight budget you spend on mobility. Choosing the wrong drivetrain for a game's demands is a fundamental design error that no amount of clever mechanisms can compensate for.</p>
        <p>Every drivetrain involves tradeoffs between <strong>maneuverability</strong>, <strong>pushing force</strong>, <strong>mechanical complexity</strong>, and <strong>build time</strong>. There is no universally best choice — it depends on the game.</p>
        <h2>Tank Drive (West Coast Drive)</h2>
        <p>Tank drive — often called <strong>West Coast Drive (WCD)</strong> in FRC — uses two sets of wheels on opposite sides of the robot. Each side is driven independently. Turning is accomplished by driving the sides at different speeds or in opposite directions.</p>
        <p><strong>Strengths:</strong></p>
        <ul>
          <li>Extremely robust and reliable — minimal number of moving parts</li>
          <li>High pushing force — all wheel traction contributes to forward/backward push</li>
          <li>Easy to build and debug</li>
          <li>Well-understood by teams at all experience levels</li>
        </ul>
        <p><strong>Weaknesses:</strong></p>
        <ul>
          <li>Cannot strafe (move sideways) — must rotate to change direction</li>
          <li>Skids when turning (scrub friction), which strains carpet and motors</li>
        </ul>
      `,
    },
    {
      type: 'image',
      src: 'https://docs.wpilib.org/en/stable/_images/layout-kitbot.jpg',
      alt: 'KitBot West Coast Drive chassis',
      caption: 'The FRC KitBot — a classic West Coast Drive configuration. Six wheels, two gearboxes, direct-drive from motors to wheels.',
      size: 'full',
    },
    {
      type: 'quiz',
      id: 'mech-dt-q1',
      question: 'A West Coast Drive robot needs to move to its right without rotating. What must it do?',
      options: [
        'Drive the right side forward and the left side backward simultaneously',
        'It cannot — WCD cannot strafe; it must rotate and then drive forward',
        'Engage the mecanum mode by reversing wheel direction',
        'Drive both sides forward at the same speed',
      ],
      correctIndex: 1,
      explanation: 'West Coast Drive can only move forward/backward and turn — it cannot strafe. To move right, a WCD robot must rotate 90° clockwise and then drive forward. This limitation is the primary reason teams consider mecanum or swerve when precise lateral positioning is required for a game task.',
    },
    {
      type: 'text',
      html: `
        <h2>Mecanum Drive</h2>
        <p>Mecanum drive uses four wheels, each with rollers mounted at a 45° angle to the wheel's axis. By combining different wheel rotation directions, the robot can move in any direction without rotating — this is called <strong>holonomic motion</strong>.</p>
        <p><strong>Strengths:</strong></p>
        <ul>
          <li>Full holonomic motion — can strafe, drive diagonally, spin, or any combination</li>
          <li>No need to rotate to change direction — useful for precise alignment tasks</li>
          <li>Simpler to build than swerve</li>
        </ul>
        <p><strong>Weaknesses:</strong></p>
        <ul>
          <li>Significantly reduced pushing force — the diagonal rollers allow sideways slip; mecanums cannot resist lateral forces</li>
          <li>Poor traction on uneven or debris-covered surfaces</li>
          <li>Each wheel must be the correct chirality (left-hand vs. right-hand) — installation errors cause incorrect motion</li>
        </ul>
      `,
    },
    {
      type: 'callout',
      variant: 'warning',
      html: '<strong>Mecanum wheel chirality:</strong> Mecanum wheels come in left-hand and right-hand variants. The correct pattern (viewed from above) is: front-left and back-right share one chirality; front-right and back-left share the other — forming an X pattern with the roller axes. Getting this wrong produces incorrect motion even with correct code.',
    },
    {
      type: 'image',
      src: 'https://docs.wpilib.org/en/stable/_images/am-14u4-6in-mecanum-upgrade.png',
      alt: 'FRC robot with mecanum wheels',
      caption: 'KitBot chassis with mecanum wheel upgrade. Note the angled rollers on each wheel — their orientation determines the direction of lateral force.',
      size: 'medium',
    },
    {
      type: 'quiz',
      id: 'mech-dt-q2',
      question: 'A game requires robots to resist being pushed by defense bots while holding a specific field position. Which drivetrain is best suited for this?',
      options: [
        'Mecanum — it can quickly strafe away from defenders',
        'Tank/West Coast Drive — its traction configuration provides superior pushing resistance',
        'Swerve — its all-wheel drive provides maximum traction',
        'Mecanum — its diagonal rollers create a lock effect when not moving',
      ],
      correctIndex: 1,
      explanation: 'Tank drive excels at pushing and resisting pushing because all wheel traction acts along the direction of the wheel. Mecanum\'s diagonal rollers allow the robot to be pushed sideways with relatively little force — the rollers cannot resist lateral loads. Swerve can also resist pushing but at far greater mechanical complexity. For defense-heavy games, tank drive\'s raw pushing power is hard to beat.',
    },
    {
      type: 'text',
      html: `
        <h2>Swerve Drive</h2>
        <p>Swerve drive — also called <strong>swerve and steer</strong> — uses four independently steered and driven modules. Each module can point its wheel in any direction, allowing the robot to move in any direction while simultaneously spinning or remaining stationary in rotation. This is true holonomic drive with full traction.</p>
        <p><strong>Strengths:</strong></p>
        <ul>
          <li>Full holonomic motion with <em>high traction</em> — can push while strafing</li>
          <li>Extremely precise field positioning and rotation control</li>
          <li>Fastest drivetrain in practice (most top teams use swerve)</li>
          <li>COTS modules (SDS MK4i, REV MAXSwerve, WCP SwerveX) make it accessible to experienced teams</li>
        </ul>
        <p><strong>Weaknesses:</strong></p>
        <ul>
          <li>High complexity — 8 motors (2 per module), 4 encoders, complex control code</li>
          <li>Higher weight and cost</li>
          <li>More failure points — a single broken module encoder can make the robot undriveable</li>
          <li>Requires experienced programmers and precise mechanical assembly</li>
        </ul>
      `,
    },
    {
      type: 'table',
      headers: ['Attribute', 'Tank/WCD', 'Mecanum', 'Swerve'],
      rows: [
        ['Holonomic motion', 'No', 'Yes', 'Yes'],
        ['Pushing power', 'High', 'Low', 'High'],
        ['Mechanical complexity', 'Low', 'Low', 'High'],
        ['Build time', 'Fast', 'Fast', 'Slow'],
        ['Motor count (typical)', '4–6', '4', '8'],
        ['Software complexity', 'Low', 'Medium', 'High'],
        ['Typical FRC use', 'Beginner to advanced', 'Intermediate', 'Advanced'],
      ],
    },
    {
      type: 'image',
      src: 'https://www.swervedrivespecialties.com/cdn/shop/products/MK4iPhoto1_grande.jpg?v=1638781263',
      alt: 'SDS MK4i swerve drive module',
      caption: 'SDS MK4i swerve module — one of the most popular COTS swerve options. Each module has a drive motor (speed) and a steer motor (direction), both with independent encoders.',
      size: 'small',
    },
    {
      type: 'quiz',
      id: 'mech-dt-q3',
      question: 'This year\'s game requires fast movement to many field locations and precise alignment to score. Your team has experienced programmers and 3 months to build. Which drivetrain is the strongest choice?',
      options: [
        'Tank drive — reliability is more important than maneuverability',
        'Mecanum — it is holonomic and faster to build than swerve',
        'Swerve — holonomic motion with high traction best matches the game requirements, and the team has the capability',
        'Mecanum — swerve is only used by top-tier teams',
      ],
      correctIndex: 2,
      explanation: 'Swerve is the best match: it provides holonomic motion for quick direction changes AND high traction for pushing and reliable scoring alignment. With experienced programmers and adequate build time, the complexity is manageable. Mecanum would sacrifice pushing power. Tank drive would work but requires rotating before changing direction — slowing multi-point scoring. The team\'s capability is the key factor that makes swerve viable here.',
    },
    {
      type: 'text',
      html: `
        <h2>Choosing the Right Drivetrain</h2>
        <p>The decision framework is straightforward:</p>
        <ol>
          <li><strong>Read the game manual carefully.</strong> Does the game reward precise lateral positioning? High pushing force? Speed across the field?</li>
          <li><strong>Assess your team's capability honestly.</strong> A mediocre swerve drive loses to a well-executed tank drive. Build what you can build well.</li>
          <li><strong>Consider build time.</strong> Drivetrain delays cascade into less time for mechanisms. A fast, reliable WCD leaves more time to build a great mechanism.</li>
          <li><strong>Talk to veteran teams.</strong> The FRC community is generous — ask what worked for them in past games with similar requirements.</li>
        </ol>
      `,
    },
  ],
}

export default drivetrains
