/**
 * Portfolio Data Configuration (Bilingual: TH / EN)
 * ข้อมูลส่วนตัว โครงงาน ประสบการณ์ฝึกงาน การศึกษา ฝึกอบรม คุณวุฒิวิชาชีพ และทักษะ
 */
window.PORTFOLIO_DATA = {
    profile: {
        initials: "AW",
        nameTh: "เอื้อสกุล วรรณสาร",
        nameEn: "Aueasakun Wannasan",
        roleTh: "วิศวกรเมคคาทรอนิกส์และหุ่นยนต์",
        roleEn: "Mechatronics & Robotics Engineer",
        taglineTh:
            "ออกแบบและพัฒนาระบบอัตโนมัติ ฮาร์ดแวร์ IoT งานเขียนแบบ 3 มิติ งานตรวจวัดและบำรุงรักษาเครื่องจักร รวมถึงงานทดสอบอิเล็กทรอนิกส์ ตั้งแต่ต้นแบบจนถึงการใช้งานจริง",
        taglineEn:
            "Designing and maintaining automation systems, Industrial IoT hardware, 3D CAD enclosures, machine diagnostics, and electronics testing — from prototype to field reliability.",
        bioTh:
            "สำเร็จการศึกษาระดับปริญญาตรี สาขาวิชาวิศวกรรมเมคคาทรอนิกส์ คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน วิทยาเขตขอนแก่น มีประสบการณ์ฝึกงานด้านการทดสอบอุปกรณ์อิเล็กทรอนิกส์ในฝ่าย R&D งานซ่อมบำรุงเครื่องจักรอุตสาหกรรม และงานอิเล็กทรอนิกส์ พร้อมทั้งผ่านการรับรองคุณวุฒิวิชาชีพระดับ 3 และระดับ 4 ด้านหุ่นยนต์และระบบอัตโนมัติ รวมถึงการอบรม IIoT และ Finite State Machine",
        bioEn:
            "Mechatronics Engineering graduate from RMUTI Khon Kaen Campus with hands-on internship experience in R&D electronics testing, industrial machine maintenance, and circuit repair. Certified at TPQI Level 3 (Robotics) and Level 4 (Manufacturing Systems Integration), with formal training in Industrial IoT and Finite State Machine control.",
        locationTh: "บ.อาฮี ต.อาฮี อ.ท่าลี่ จ.เลย 42140",
        locationEn: "Ban Ahi, Ahi, Tha Li, Loei 42140, Thailand",
        phone: "094-718-5893",
        phoneRaw: "0947185893",
        email: "aue142loei@gmail.com",
        availabilityTh: "พร้อมเริ่มงานทันที",
        availabilityEn: "Available for opportunities",
        // ใส่ลิงก์เว็บ Portfolio จริงหลังเปิด GitHub Pages (เช่น https://username.github.io/portfolio/)
        publicUrl: ""
    },

    highlights: [
        {
            value: "ระดับ 3–4",
            valueEn: "Level 3–4",
            labelTh: "คุณวุฒิวิชาชีพหุ่นยนต์ & อัตโนมัติ",
            labelEn: "TPQI Robotics & Automation Certs"
        },
        {
            value: "5 หลักสูตร",
            valueEn: "5 Courses",
            labelTh: "การอบรม IIoT / FSM / เมคคาทรอนิกส์",
            labelEn: "IIoT, FSM & Mechatronics Training"
        },
        {
            value: "20 เดือน",
            valueEn: "20 Mos",
            labelTh: "ประสบการณ์ฝึกงานอุตสาหกรรม & R&D",
            labelEn: "Industrial & R&D Internship"
        },
        {
            value: "3.42",
            labelTh: "เกรดเฉลี่ย วศ.บ. (GPAX)",
            labelEn: "B.Eng. GPAX"
        }
    ],

    categories: [
        { id: "all", labelTh: "ทั้งหมด", labelEn: "All" },
        { id: "iot", labelTh: "IoT & Embedded", labelEn: "IoT & Embedded" },
        { id: "automation", labelTh: "ระบบอัตโนมัติ & นิวเมติกส์", labelEn: "Automation & Pneumatics" },
        { id: "hardware", labelTh: "ฮาร์ดแวร์ & ทดสอบ", labelEn: "Hardware & Testing" }
    ],

    projects: [
        {
            id: "iot-temp-monitor",
            category: "iot",
            levelTh: "โครงงานระดับปริญญาตรี",
            levelEn: "Bachelor's Project",
            year: "2025 – 2026",
            titleTh: "ระบบวัดอุณหภูมิและความชื้นแบบเรียลไทม์สำหรับโรงงาน (IoT Monitoring)",
            titleEn: "Real-Time Industrial Temperature & Humidity Monitoring System (IoT)",
            roleTh: "ออกแบบกล่องใส่บอร์ด • ประกอบและติดตั้งหน้างาน • แก้ไขโค้ด & ขึ้นรูปแบบหน้าแดชบอร์ด • ทำรูปเล่มโปรเจ็กต์",
            roleEn: "Enclosure 3D Design • Hardware Assembly & Installation • Code Debugging & Dashboard UI • Project Report",
            summaryTh:
                "โปรเจ็กต์จบที่พัฒนาให้บริษัทใช้งานจริง โดยใช้เซนเซอร์ DHT11 และบอร์ด ESP32 ส่งค่าแบบไร้สายไปยัง Raspberry Pi (Master) เพื่อรวมข้อมูลแสดงผลบนแดชบอร์ดผังพื้นที่ที่พัฒนาขึ้นเอง",
            summaryEn:
                "Industry-deployed graduation project using DHT11 sensors and ESP32 nodes streaming telemetry wirelessly to a Raspberry Pi Master, displaying live floor-plan status on a custom-built Facility Monitoring dashboard.",
            tags: ["ESP32", "Raspberry Pi (Master)", "DHT11", "MQTT", "Python", "Dashboard UI", "SolidWorks"],
            metrics: [
                { labelTh: "ระยะทดสอบไร้สาย", labelEn: "Wireless Range", value: "0 – 50 m" },
                { labelTh: "ทดสอบต่อเนื่อง", labelEn: "Endurance Test", valueTh: "11 วัน", valueEn: "11 Days" },
                { labelTh: "รอบบันทึกข้อมูล", labelEn: "Log Interval", valueTh: "ทุก 30 นาที", valueEn: "Every 30 min" }
            ],
            detailsTh: [
                "สถาปัตยกรรมระบบ Master–Node: ใช้เซนเซอร์ DHT11 ร่วมกับบอร์ด ESP32 เป็นตัวส่งข้อมูลจากแต่ละจุดตรวจวัดผ่าน Wi-Fi (MQTT) และใช้ Raspberry Pi ทำหน้าที่เป็น Master รับค่าจากทุกจุดมาประมวลผลและบันทึกข้อมูลทุกๆ 30 นาที",
                "การออกแบบกล่องและประกอบติดตั้ง: ออกแบบกล่องใส่บอร์ดป้องกันอุปกรณ์ด้วย SolidWorks และขึ้นรูปด้วยการพิมพ์ 3 มิติ พร้อมประกอบวงจรและติดตั้งจุดเซนเซอร์ในพื้นที่ใช้งานจริงของบริษัท",
                "การพัฒนาแดชบอร์ดและแก้ไขโค้ด: ร่วมขึ้นรูปแบบหน้าจอ Facility Monitoring Dashboard แสดงสถานะและค่าอุณหภูมิ-ความชื้นรายจุดบนผังโรงงาน (เช่น จุด E10–E14, F11–F14, F18) พร้อมปุ่มสั่งบันทึกทันที (Log Data Now), รีสตาร์ทตัวรับสัญญาณ และส่งออกรายงาน",
                "การทดสอบและจัดทำรูปเล่ม: ดำเนินการทดสอบเสถียรภาพต่อเนื่อง 11 วัน ที่ระยะ 0–50 เมตร เพื่อวิเคราะห์การสูญหายของข้อมูล (Data Loss) พร้อมจัดทำเอกสารรูปเล่มโปรเจ็กต์จบสมบูรณ์"
            ],
            detailsEn: [
                "Master–Node Architecture: Built wireless sensor nodes using DHT11 + ESP32 transmitting over Wi-Fi (MQTT) to a central Raspberry Pi Master that aggregates all nodes and logs data every 30 minutes.",
                "Enclosure Design & Installation: Modeled custom protective housings in SolidWorks, fabricated via 3D printing, and handled hardware assembly and field installation at the partner company.",
                "Dashboard UI & Code Support: Co-designed the custom Facility Monitoring Dashboard layout displaying live zone temperatures and humidity across the floor map (e.g., E10–E14, F11–F14, F18) with Log Data Now, Restart Receiver, and Export Report controls, and assisted with code debugging.",
                "Field Validation & Documentation: Executed an 11-day continuous test across 0–50 meters to analyze data loss and authored the complete graduation project thesis."
            ],
            accent: "#1d4ed8",
            icon: "iot",
            image: "assets/projects/iot-dashboard.jpg",
            gallery: [
                {
                    src: "assets/projects/iot-dashboard.jpg",
                    partTh: "พาสหน้าจอแดชบอร์ด & ซอฟต์แวร์ (Raspberry Pi Master)",
                    partEn: "Dashboard UI & Software (Raspberry Pi Master)",
                    captionTh:
                        "ขึ้นรูปแบบหน้าจอ Facility Monitoring Dashboard และร่วมแก้ไขโค้ดสำหรับแสดงผลค่าอุณหภูมิ-ความชื้นจากเซนเซอร์แต่ละจุดบนผังพื้นแบบเรียลไทม์ พร้อมฟังก์ชัน Log Data Now และ Restart Receiver",
                    captionEn:
                        "Co-designed the Facility Monitoring Dashboard UI and assisted in code debugging to display real-time zone temperature/humidity on the facility floor map with Log Data Now and Restart Receiver controls."
                },
                {
                    src: "assets/projects/iot-enclosure-esp32.jpg",
                    partTh: "พาสออกแบบกล่อง & ประกอบติดตั้งฮาร์ดแวร์ (ESP32 + DHT11)",
                    partEn: "Enclosure Design & Hardware Assembly (ESP32 + DHT11)",
                    captionTh:
                        "ออกแบบกล่องใส่บอร์ดด้วย SolidWorks และพิมพ์ 3 มิติ พร้อมประกอบติดตั้งชุดส่งข้อมูล ESP32 และเซนเซอร์ DHT11 สำหรับนำไปติดตั้งตามจุดตรวจวัดในบริษัท",
                    captionEn:
                        "Designed the 3D-printed protective enclosure in SolidWorks and assembled the ESP32 + DHT11 wireless sensing node for deployment at the company site."
                }
            ]
        },
        {
            id: "conveyor-sorter",
            category: "automation",
            levelTh: "โครงงานระดับ ปวส.",
            levelEn: "High Vocational Project",
            year: "2023 – 2024",
            titleTh: "เครื่องสายพานลำเลียงคัดแยกโลหะและอโลหะอัตโนมัติ",
            titleEn: "Automated Metal & Non-Metal Conveyor Sorting Machine",
            roleTh: "ออกแบบโครงสร้างสายพานและระบบส่งกำลัง • เขียนโปรแกรมควบคุม PLC (Ladder Diagram)",
            roleEn: "Conveyor Frame & Drive Structure Design • PLC Ladder Diagram Programming",
            summaryTh:
                "ระบบสายพานคัดแยกชิ้นงานโลหะและอโลหะอัตโนมัติ ควบคุมด้วย PLC (Ladder Diagram) ร่วมกับเซนเซอร์ตรวจจับ 2 ชนิด และกระบอกสูบนิวเมติกส์สำหรับผลักคัดแยกชิ้นงาน",
            summaryEn:
                "Automated conveyor sorting system controlled via PLC Ladder logic, combining dual proximity sensors and pneumatic pusher cylinders to classify metal and non-metal parts.",
            tags: ["PLC Ladder Logic", "Structural Design", "Pneumatic System", "Inductive Sensor", "Capacitive Sensor", "Control Wiring"],
            metrics: [
                { labelTh: "ระบบควบคุม", labelEn: "Controller", value: "PLC Ladder" },
                { labelTh: "การตรวจจับ", labelEn: "Detection", valueTh: "เซนเซอร์ 2 ชนิด", valueEn: "Dual Sensors" },
                { labelTh: "ชุดขับคัดแยก", labelEn: "Actuator", valueTh: "นิวเมติกส์ลม", valueEn: "Pneumatic Pusher" }
            ],
            detailsTh: [
                "ออกแบบและประกอบโครงสร้างเครื่อง: ออกแบบโครงเหล็กสายพานลำเลียง จุดติดตั้งตลับลูกปืนเพลาขับ-เพลาตาม ระบบมอเตอร์และเฟืองโซ่ส่งกำลัง รวมถึงขายึดเซนเซอร์และกระบอกสูบลมนิวเมติกส์",
                "เขียนโปรแกรม PLC (Ladder Diagram): ออกแบบตรรกะและเขียนโค้ด Ladder Diagram สำหรับอ่านสัญญาณจากเซนเซอร์ตรวจจับโลหะ (Inductive) และอโลหะ (Capacitive) เพื่อสั่งงานโซลินอยด์วาล์วและกระบอกสูบผลักชิ้นงานลงถาดคัดแยก",
                "ประกอบและทดสอบระบบอัตโนมัติ: เดินสายไฟตู้ควบคุม ปรับตั้งระยะเซนเซอร์และจังหวะเวลาการผลักให้คัดแยกชิ้นงานบนสายพานได้อย่างแม่นยำ"
            ],
            detailsEn: [
                "Structural & Mechanical Design: Designed and fabricated the steel conveyor frame, bearing mounts, DC gear motor and chain-sprocket drive assembly, plus sensor and pneumatic cylinder brackets.",
                "PLC Ladder Programming: Developed Ladder Diagram logic to process Inductive (metal) and Capacitive (non-metal) sensor inputs and actuate pneumatic solenoid valves at precise timing.",
                "Integration & Calibration: Wired the control enclosure, calibrated sensor thresholds, and tuned pneumatic pusher timing for reliable sorting accuracy."
            ],
            accent: "#0f766e",
            icon: "automation",
            image: "assets/projects/conveyor-system.jpg",
            gallery: [
                {
                    src: "assets/projects/conveyor-system.jpg",
                    partTh: "พาสระบบควบคุม PLC & ภาพรวมเครื่องคัดแยก",
                    partEn: "PLC Control & Complete Sorting System",
                    captionTh:
                        "ภาพรวมเครื่องสายพานลำเลียงพร้อมตู้ควบคุม PLC (เขียน Ladder Diagram), เซนเซอร์ตรวจจับ 2 ชนิด, กระบอกสูบนิวเมติกส์ 2 ชุด และถาดรองรับชิ้นงานโลหะ/อโลหะ",
                    captionEn:
                        "Full conveyor sorting station featuring dual proximity sensors, two pneumatic pusher cylinders, collection bins, and the PLC Ladder-controlled electrical cabinet."
                },
                {
                    src: "assets/projects/conveyor-frame-pneumatics.jpg",
                    partTh: "พาสออกแบบโครงสร้าง & จุดยึดชุดนิวเมติกส์",
                    partEn: "Structural Frame & Pneumatic Mounting",
                    captionTh:
                        "โครงสร้างเหล็กสายพานที่ออกแบบและเชื่อมประกอบเอง พร้อมจุดยึดตลับลูกปืนปรับความตึงสายพาน และโครงยึดกระบอกสูบลมนิวเมติกส์",
                    captionEn:
                        "Custom-designed and welded steel frame with belt-tension bearing blocks and overhead mounting brackets for pneumatic actuators."
                },
                {
                    src: "assets/projects/conveyor-chain-drive.jpg",
                    partTh: "พาสระบบส่งกำลัง (มอเตอร์และชุดขับโซ่)",
                    partEn: "Motor & Chain Drive Mechanism",
                    captionTh:
                        "ชุดมอเตอร์เกียร์และระบบส่งกำลังด้วยเฟืองโซ่ที่ติดตั้งเข้ากับโครงสร้างด้านล่าง เพื่อขับเคลื่อนสายพานลำเลียงให้ทำงานได้อย่างต่อเนื่อง",
                    captionEn:
                        "DC gear motor and chain-and-sprocket transmission mounted beneath the frame to drive the conveyor belt smoothly."
                }
            ]
        },
        {
            id: "ozone-sterilizer",
            category: "hardware",
            levelTh: "โครงงานระดับ ปวช.",
            levelEn: "Vocational Project",
            year: "2020 – 2022",
            titleTh: "เครื่องอบโอโซนฆ่าเชื้อโรค",
            titleEn: "Ozone Sterilization Cabinet",
            roleTh: "ออกแบบกล่อง/ตัวตู้ • วางระบบการทำงานและวงจรควบคุม",
            roleEn: "Enclosure & Cabinet Design • System Workflow & Control Architecture",
            summaryTh:
                "ออกแบบตัวตู้และวางระบบการทำงานของเครื่องอบโอโซนฆ่าเชื้อโรค พร้อมประกอบวงจรควบคุมและผ่านการทดสอบประสิทธิภาพการฆ่าเชื้อได้ถึง 98.99%",
            summaryEn:
                "Designed the cabinet enclosure and system workflow for an ozone sterilization unit, wired the control circuitry, and validated a 98.99% disinfection rate.",
            tags: ["Enclosure Design", "System Architecture", "Circuit Design", "Soldering", "Ozone Generator"],
            metrics: [
                { labelTh: "ประสิทธิภาพฆ่าเชื้อ", labelEn: "Disinfection Rate", value: "98.99%" },
                { labelTh: "ระดับโครงงาน", labelEn: "Level", valueTh: "ปวช. อิเล็กทรอนิกส์", valueEn: "Vocational" }
            ],
            detailsTh: [
                "ออกแบบกล่องและตัวตู้ (Enclosure Design): ออกแบบโครงสร้างตู้อบให้ปิดสนิทปลอดภัยต่อการกักเก็บก๊าซโอโซน พร้อมจัดวางตำแหน่งติดตั้งชุดกำเนิดโอโซน พัดลมหมุนเวียน และแผงควบคุม",
                "วางระบบการทำงานและวงจรไฟฟ้า: ออกแบบลำดับการทำงานและวงจรควบคุมเวลาการปล่อยโอโซนให้เหมาะสมกับรอบการฆ่าเชื้อ",
                "ประกอบ ทดสอบ และประเมินผล: ประกอบบัดกรีวงจร ตรวจสอบความปลอดภัยของระบบ และผ่านการทดสอบประสิทธิภาพการฆ่าเชื้อโรคได้สูงถึง 98.99%"
            ],
            detailsEn: [
                "Cabinet & Enclosure Design: Designed the sealed sterilization housing for safe ozone containment and arranged internal layout for the ozone generator, circulation fan, and control panel.",
                "System Workflow & Control Circuit: Planned the operational sequence and electrical timing circuit for controlled ozone generation cycles.",
                "Assembly & Validation: Built and soldered the control unit, verified operational safety, and achieved a 98.99% disinfection rate."
            ],
            noPhotoNoteTh: "ไม่มีภาพถ่ายและไฟล์โครงงานต้นฉบับเนื่องจากเป็นผลงานเก่า (ระดับ ปวช.)",
            noPhotoNoteEn: "Original photos and project files from this vocational project are no longer archived.",
            accent: "#0369a1",
            icon: "hardware",
            image: ""
        },
        {
            id: "delta-psu-testing",
            category: "hardware",
            levelTh: "ประสบการณ์ฝึกงาน R&D",
            levelEn: "R&D Internship",
            year: "2026 (8 เดือน / 8 Mos)",
            titleTh: "การทดสอบชุดจ่ายไฟ PSU (Power supply unit) และ CBU (capacitor bank unit) — Delta Electronics",
            titleEn: "PSU & CBU Hardware Testing — Delta Electronics (R&D TE CDBU)",
            roleTh: "ช่วยวิศวกรทดสอบ PSU/CBU • ตรวจวัดสัญญาณเซนเซอร์และบันทึกผล",
            roleEn: "PSU/CBU Test Support • Sensor Measurement & Signal Logging",
            summaryTh:
                "สนับสนุนทีมวิศวกรทดสอบในฝ่าย R&D ตรวจวัดสัญญาณเซนเซอร์ วิเคราะห์ความสมบูรณ์ของสัญญาณ และบันทึกผลการทดสอบชุดจ่ายไฟ",
            summaryEn:
                "Supported R&D test engineers in validating Power Supply Units (PSU) and CBU components, measuring sensor outputs, and verifying signal integrity.",
            tags: ["PSU Testing", "Signal Integrity", "Sensor Measurement", "R&D QA"],
            metrics: [
                { labelTh: "หน่วยงาน", labelEn: "Department", value: "R&D TE CDBU" },
                { labelTh: "ระยะเวลา", labelEn: "Duration", valueTh: "8 เดือน", valueEn: "8 Months" }
            ],
            detailsTh: [
                "ช่วยวิศวกรทดสอบการทำงานของชุดจ่ายไฟ PSU (Power supply unit) และ CBU (capacitor bank unit) ตามขั้นตอนมาตรฐาน",
                "ตรวจวัดค่าจากเซนเซอร์ จดบันทึกข้อมูลการทดสอบอย่างเป็นระบบ และตรวจสอบความสมบูรณ์ของสัญญาณ"
            ],
            detailsEn: [
                "Assisted senior test engineers in evaluating Power Supply Units (PSU) and CBU assemblies.",
                "Measured sensor outputs, logged diagnostic test data, and checked signal integrity."
            ],
            accent: "#1e3a8a",
            icon: "testing",
            image: ""
        }
    ],

    experience: [
        {
            roleTh: "นักศึกษาฝึกงาน (Test Engineering Intern)",
            roleEn: "Test Engineering Intern",
            org: "Delta Electronics (Thailand) PCL | R&D TE CDBU",
            periodTh: "ก.ค. 2569 (8 เดือน)",
            periodEn: "Jul 2026 (8 Months)",
            bulletsTh: [
                "ช่วยวิศวกรทดสอบการทำงานของชุดจ่ายไฟ (PSU) และชิ้นส่วน CBU",
                "วัดค่าจากเซนเซอร์ จดบันทึกข้อมูลการทดสอบ และตรวจเช็คความสมบูรณ์ของสัญญาณ"
            ],
            bulletsEn: [
                "Assisted senior engineers in testing Power Supply Units (PSU) and CBU components.",
                "Measured sensor outputs, recorded diagnostic data, and checked signal integrity."
            ]
        },
        {
            roleTh: "นักศึกษาฝึกงานช่างเทคนิควิศวกรรม (Engineering Technician Intern)",
            roleEn: "Engineering Technician Intern",
            org: "Engineering Technology Maintenance Service Co., Ltd.",
            periodTh: "10 เดือน",
            periodEn: "10 Months",
            bulletsTh: [
                "ฝึกงานซ่อมบำรุงและตรวจแก้ปัญหาของระบบเมคคาทรอนิกส์ในโรงงานอุตสาหกรรม",
                "ช่วยงานบำรุงรักษาตามรอบ (PM) ตรวจเช็คตู้ควบคุมไฟฟ้า และซ่อมอุปกรณ์ฮาร์ดแวร์"
            ],
            bulletsEn: [
                "Maintained and troubleshot industrial mechatronic systems across a 10-month placement.",
                "Supported preventive maintenance (PM), electrical control panel checks, and hardware repairs."
            ]
        },
        {
            roleTh: "นักศึกษาฝึกงานช่างอิเล็กทรอนิกส์ (Electronics Technician Intern)",
            roleEn: "Electronics Technician Intern",
            org: "ร้านท่าลี่จานดาวเทียม จ.เลย",
            orgEn: "Tha Li Satellite Dish Shop — Loei",
            periodTh: "2 เดือน",
            periodEn: "2 Months",
            bulletsTh: [
                "ติดตั้งจานดาวเทียม ปรับจูนสัญญาณ RF เดินสาย และซ่อมแผงวงจรเครื่องรับสัญญาณ"
            ],
            bulletsEn: [
                "Installed satellite dishes, tuned RF signals, ran wiring, and repaired receiver circuit boards."
            ]
        }
    ],

    education: [
        {
            degreeTh: "ปริญญาตรี (จบการศึกษา) — สาขาวิชาวิศวกรรมเมคคาทรอนิกส์",
            degreeEn: "Bachelor's Degree (Graduated) — Mechatronics Engineering",
            facultyTh: "คณะวิศวกรรมศาสตร์",
            facultyEn: "Faculty of Engineering",
            schoolTh: "มหาวิทยาลัยเทคโนโลยีราชมงคลอีสาน (วิทยาเขตขอนแก่น)",
            schoolEn: "Rajamangala University of Technology Isan (Khon Kaen Campus)",
            periodTh: "จบการศึกษา (GPAX 3.42)",
            periodEn: "Graduated (GPAX 3.42)",
            gpax: "3.42"
        },
        {
            degreeTh: "อาชีวศึกษา ปวส. — สาขาวิชาเมคคาทรอนิกส์และหุ่นยนต์",
            degreeEn: "High Vocational Certificate — Mechatronics and Robotics",
            facultyTh: "คณะเมคคาทรอนิกส์",
            facultyEn: "Department of Mechatronics",
            schoolTh: "วิทยาลัยเทคนิคเลย",
            schoolEn: "Loei Technical College",
            periodTh: "จบการศึกษา 2567",
            periodEn: "Graduated 2024",
            gpax: "3.56"
        },
        {
            degreeTh: "อาชีวศึกษา ปวช. — สาขาวิชาอิเล็กทรอนิกส์",
            degreeEn: "Vocational Certificate — Electronics",
            facultyTh: "คณะอิเล็กทรอนิกส์",
            facultyEn: "Department of Electronics",
            schoolTh: "วิทยาลัยเทคนิคเลย",
            schoolEn: "Loei Technical College",
            periodTh: "จบการศึกษา 2565",
            periodEn: "Graduated 2022",
            gpax: "3.69"
        }
    ],

    certifications: [
        {
            id: "tpqi-robotics-lv3",
            branchTh: "สาขาวิชาชีพหุ่นยนต์และระบบอัตโนมัติ — สาขาหุ่นยนต์",
            branchEn: "Robotics & Automation — Robotics Branch",
            titleTh: "อาชีพช่างควบคุมหุ่นยนต์ ระดับ 3",
            titleEn: "Robot Operator / Controller — Level 3",
            level: "Level 3",
            issuerTh: "สถาบันคุณวุฒิวิชาชีพ (องค์การมหาชน) — TPQI",
            issuerEn: "Thailand Professional Qualification Institute (TPQI)",
            certNo: "OSCN-TP0046A/RAC-000-3-313901-B-26/047389",
            pages: ["assets/certs/tpqi-level3-qr.png"]
        },
        {
            id: "tpqi-automation-lv4",
            branchTh: "สาขาวิชาชีพหุ่นยนต์และระบบอัตโนมัติ — สาขาระบบอัตโนมัติ",
            branchEn: "Robotics & Automation — Automation Branch",
            titleTh: "อาชีพนักบูรณาการระบบการผลิต ระดับ 4",
            titleEn: "Manufacturing System Integrator — Level 4",
            level: "Level 4",
            issuerTh: "สถาบันคุณวุฒิวิชาชีพ (องค์การมหาชน) — TPQI",
            issuerEn: "Thailand Professional Qualification Institute (TPQI)",
            certNo: "OSCN-TP0046A/RAC-RAC-4-214100-B-25/006906",
            pages: ["assets/certs/tpqi-level4-qr.png"]
        }
    ],

    trainings: [
        {
            id: "cert-skill-standard-lv1",
            titleTh: "ช่างเมคคาทรอนิกส์และหุ่นยนต์อุตสาหกรรม ระดับ 1",
            titleEn: "Industrial Mechatronics & Robotics Technician — Level 1",
            hoursTh: "ผ่านมาตรฐาน 86.80%",
            hoursEn: "Passed 86.80%",
            typeTh: "หนังสือรับรองผู้ผ่านการทดสอบมาตรฐานฝีมือแรงงานแห่งชาติ (แบบ มฐ.๖)",
            typeEn: "National Skill Standard Assessment Certificate",
            issuerTh: "กรมพัฒนาฝีมือแรงงาน กระทรวงแรงงาน",
            issuerEn: "Department of Skill Development, Ministry of Labour",
            dateTh: "22 ธันวาคม พ.ศ. 2568",
            dateEn: "22 December 2025",
            certNo: "สพม.0039/2569",
            scoreTh: "คะแนนรวม 86.80% (ภาคความรู้ 12% • ภาคความสามารถ 74.80%)",
            scoreEn: "Total Score 86.80% (Theoretical 12% • Practical 74.80%)",
            pdfUrl: "assets/certs/skill-standard-mechatronics-lv1.pdf",
            pages: [
                "assets/certs/preview/skill-standard-mechatronics-lv1-p1.png",
                "assets/certs/preview/skill-standard-mechatronics-lv1-p2.png",
                "assets/certs/preview/skill-standard-mechatronics-lv1-p3.png"
            ]
        },
        {
            id: "cert-mechatronics-tech-lv1",
            titleTh: "เทคโนโลยีเมคคาทรอนิกส์และหุ่นยนต์อุตสาหกรรม ระดับ 1",
            titleEn: "Mechatronics and Industrial Robot Technology — Level 1",
            hoursTh: "30 ชั่วโมง",
            hoursEn: "30 Hours",
            typeTh: "วุฒิบัตรการฝึกยกระดับฝีมือ",
            typeEn: "Upskilling Course Certificate",
            issuerTh: "กรมพัฒนาฝีมือแรงงาน กระทรวงแรงงาน",
            issuerEn: "Department of Skill Development, Ministry of Labour",
            dateTh: "14 พฤศจิกายน พ.ศ. 2568",
            dateEn: "14 November 2025",
            pdfUrl: "assets/certs/mechatronics-robotics-tech-lv1.pdf",
            pages: ["assets/certs/preview/mechatronics-robotics-tech-lv1-p1.png"]
        },
        {
            id: "cert-automation-fsm",
            titleTh: "การออกแบบโปรแกรมควบคุมระบบอัตโนมัติและเมคคาทรอนิกส์ - ไฟไนต์สเตตแมชชีน",
            titleEn: "Programming Design in Automation & Mechatronics System — Finite State Machine",
            hoursTh: "30 ชั่วโมง",
            hoursEn: "30 Hours",
            typeTh: "วุฒิบัตรการฝึกยกระดับฝีมือ",
            typeEn: "Upskilling Course Certificate",
            issuerTh: "กรมพัฒนาฝีมือแรงงาน กระทรวงแรงงาน",
            issuerEn: "Department of Skill Development, Ministry of Labour",
            dateTh: "10 พฤศจิกายน พ.ศ. 2568",
            dateEn: "10 November 2025",
            pdfUrl: "assets/certs/automation-fsm-30h.pdf",
            pages: ["assets/certs/preview/automation-fsm-30h-p1.png"]
        },
        {
            id: "cert-iiot-lv2",
            titleTh: "การใช้เทคโนโลยี Industrial Internet of Things ในงานอุตสาหกรรม ระดับ 2",
            titleEn: "Industrial Internet of Things (IIoT) in Industry — Level 2",
            hoursTh: "30 ชั่วโมง",
            hoursEn: "30 Hours",
            typeTh: "วุฒิบัตรการฝึกยกระดับฝีมือ",
            typeEn: "Upskilling Course Certificate",
            issuerTh: "กรมพัฒนาฝีมือแรงงาน กระทรวงแรงงาน",
            issuerEn: "Department of Skill Development, Ministry of Labour",
            dateTh: "14 ธันวาคม พ.ศ. 2569",
            dateEn: "14 December 2026",
            pdfUrl: "assets/certs/iiot-level2-30h.pdf",
            pages: ["assets/certs/preview/iiot-level2-30h-p1.png"]
        },
        {
            id: "cert-iiot-lv1",
            titleTh: "การใช้เทคโนโลยี Industrial Internet of Things ในงานอุตสาหกรรม ระดับ 1",
            titleEn: "Industrial Internet of Things (IIoT) in Industry — Level 1",
            hoursTh: "30 ชั่วโมง",
            hoursEn: "30 Hours",
            typeTh: "วุฒิบัตรการฝึกยกระดับฝีมือ",
            typeEn: "Upskilling Course Certificate",
            issuerTh: "กรมพัฒนาฝีมือแรงงาน กระทรวงแรงงาน",
            issuerEn: "Department of Skill Development, Ministry of Labour",
            dateTh: "14 ธันวาคม พ.ศ. 2569",
            dateEn: "14 December 2026",
            pdfUrl: "assets/certs/iiot-level1-30h.pdf",
            pages: ["assets/certs/preview/iiot-level1-30h-p1.png"]
        }
    ],

    proficiencySkills: [
        {
            groupTh: "ทักษะความรู้ตามสายอาชีพ",
            groupEn: "Core Vocational & Diagnostic Skills",
            items: [
                { nameTh: "ทักษะการใช้เครื่องมือวัด", nameEn: "Measuring Instruments", levelTh: "ดี", levelEn: "Good", tone: "good" },
                { nameTh: "ทักษะการใช้โปรแกรม Microsoft", nameEn: "Microsoft Office Suite", levelTh: "ดี", levelEn: "Good", tone: "good" },
                { nameTh: "ทักษะการใช้เครื่อง Alignment", nameEn: "Shaft Alignment Machine", levelTh: "ปานกลาง", levelEn: "Intermediate", tone: "mid" },
                { nameTh: "ทักษะการใช้เครื่องวัด Vibration", nameEn: "Vibration Analyzer", levelTh: "ปานกลาง", levelEn: "Intermediate", tone: "mid" },
                { nameTh: "ทักษะการใช้เครื่อง Dynamic Balance", nameEn: "Dynamic Balancing Machine", levelTh: "ปานกลาง", levelEn: "Intermediate", tone: "mid" }
            ]
        },
        {
            groupTh: "ทักษะด้านดิจิทัลและการพิมพ์",
            groupEn: "Digital & Typing Skills",
            items: [
                { nameTh: "การใช้สื่อโซเชียลและเครื่องมือดิจิทัล", nameEn: "Social & Digital Tools", levelTh: "ดี", levelEn: "Good", tone: "good" },
                { nameTh: "ทักษะการพิมพ์ภาษาไทย", nameEn: "Thai Typing Speed", levelTh: "35 คำ/นาที", levelEn: "35 WPM", tone: "info" },
                { nameTh: "ทักษะการพิมพ์ภาษาอังกฤษ", nameEn: "English Typing Speed", levelTh: "25 คำ/นาที", levelEn: "25 WPM", tone: "info" }
            ]
        },
        {
            groupTh: "ทักษะด้านภาษา",
            groupEn: "Language Proficiency",
            items: [
                { nameTh: "ภาษาไทย (ฟัง / พูด)", nameEn: "Thai (Listening / Speaking)", levelTh: "ดีเยี่ยม", levelEn: "Fluent", tone: "excellent" },
                { nameTh: "ภาษาไทย (อ่าน / เขียน)", nameEn: "Thai (Reading / Writing)", levelTh: "ดี", levelEn: "Good", tone: "good" },
                { nameTh: "ภาษาอังกฤษ (ฟัง / พูด / อ่าน / เขียน)", nameEn: "English (4 Skills)", levelTh: "เริ่มต้น", levelEn: "Basic", tone: "basic" }
            ]
        }
    ],

    skillGroups: [
        {
            titleTh: "ไมโครคอนโทรลเลอร์ & IoT",
            titleEn: "Microcontrollers & IoT",
            items: ["ESP32", "Raspberry Pi", "Arduino", "MQTT Protocol", "Industrial IoT (IIoT)", "Wi-Fi Telemetry", "Serial Comm", "DHT11 Sensors"]
        },
        {
            titleTh: "โปรแกรม & เขียนแบบ 3 มิติ",
            titleEn: "Programming & 3D CAD",
            items: ["PLC Ladder Diagram", "Finite State Machine", "Python", "C / C++", "Dashboard UI", "SolidWorks (3D & Enclosure)", "Cura Slicer"]
        },
        {
            titleTh: "เครื่องจักร งานช่าง & ทดสอบ",
            titleEn: "Machinery, Hardware & Testing",
            items: ["Pneumatic Systems", "Alignment / Vibration / Balance", "3D Printing (PETG/ABS/Resin)", "Circuit Design", "Soldering", "Data Loss Analysis", "PSU & Signal Check"]
        }
    ]
};
