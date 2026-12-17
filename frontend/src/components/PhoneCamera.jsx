import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Peer from 'peerjs';
import { io } from 'socket.io-client';
import './Sender.css';

const SIGNALING_SERVER = 'https://camweb-multistream.onrender.com';

// --- EXISTING DATA (all arrays remain exactly the same) ---
const semestersData = [
    {
        id: 1, name: 'SEM 1', subjects: [{ name: 'Physics-1', pdfUrl: null }, { name: 'Mathematics-1A', pdfUrl: null }, {
            name: 'Basic electrical engineering',
            pdfUrl: null,
            videos: [
                { url: 'https://www.youtube.com/embed/Vd2UJiIPbag', title: 'Basic Electrical Engineering (BEE) | Introduction to BEE | 1st Year Engineering | Complete Basics' },
                { url: 'https://www.youtube.com/embed/FjaJEo7knF4', title: 'Basic Electrical Engineering | DC Networks | Ohmâ€™s Law & KVL | Lecture 01 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/LdMXFW3d_Mw', title: 'Basic Electrical Engineering | DC Networks | (KVL) | Part 2 | Lecture 02 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/MJl_eQHNf-A', title: 'Basic Electrical Engineering | DC Networks | (KCL) | Lecture 03 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/UsLbB5k9iuY', title: 'Basic Electrical Engineering | Theveninâ€™s Theorem | Lecture 04 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/1QfNg965OyE', title: 'Basic Electrical | Network Reduction Theorems | Nortonâ€™s Theorem | Lecture 05 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/wWihXHCOmUc', title: 'Basic Electrical Engineering | Superposition Theorem | Lecture 06 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/dpImV7d08_8', title: 'Basic Electrical Engineering | Maximum Power Transfer Theorem | Lecture 07 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/Y9d28AjDTp8', title: 'Basic Electrical Engineering | Single Phase AC Circuits | Lecture 08 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/RihjG6wbQL4', title: 'Basic Electrical Engineering | Intro to Single Phase AC Circuits| Lecture 09 |1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/86L1ZONtiro', title: 'Basic Electrical Engineering | Representation of Single Phase AC | Lecture 10 |1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/4rELXm5sd1Y', title: 'BEE | Representation of Single Phase AC | Part 2 | Lecture 11 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/ulGKCeOoR88', title: 'Basic Electrical Engineering | Analysis of Single Phase AC | Lecture 12 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/tWp4TBuK1jg', title: 'Basic Electrical Engineering |Analysis of Single Phase AC | Part 2 |Lecture 13| 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/etutCEfo8EI', title: 'Basic Electrical Engineering | Components of Single Phase AC | Lecture 14 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/1w3D9S96qMs', title: 'Basic Electrical Engineering | Module Summary | Lecture 15 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/l3gM0qrHWas', title: 'Basic Electrical Engineering | Numericals on Series AC Circuits | Lecture 16 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/QyowFLmeY10', title: 'Basic Electrical Engineering | Numericals on Parallel AC Circuits | Lecture 17 |1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/gQNOd0MY2RA', title: 'Basic Electrical Engineering| Series & Parallel Combined AC Circuits | Lecture 18 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/jBFH8nxjEZk', title: 'Basic Electrical Engineering | Introduction to Three-Phase AC Circuits | Lecture 19 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/k_FqhE0uNEU', title: 'Basic Electrical Engineering | Introduction to Three-Phase AC Circuits | Lecture 20 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/HKRFX7AtYig', title: 'Basic Electrical Engineering| Phase Sequence in Three-Phase AC Circuits | Lecture 21 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/aS5bkOMZRIs', title: 'Basic Electrical | Star Connection in Three-Phase AC Circuits | Lecture 22 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/pTkNXgGXCjo', title: 'Basic Electrical | Delta Connection in Three-Phase AC Circuits | Lecture 23 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/SHOo6rLRFVQ', title: 'Basic Electrical Engineering | Power in Three-Phase AC Circuits | Lecture 24 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/S5464NnKOq4', title: 'Basic Electrical Engineering| Numericals on Three-Phase AC Circuits |Lecture 25|1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/-V87ANqaHD4', title: 'Basic Electrical Engineering | Module 4: Magnetic Circuits | Lecture 26 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/UdaDs-zKfsA', title: 'Basic Electrical Engineering | Introduction to Magnetic Circuits | Lecture 27 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/cw9f33jLkd4', title: 'Basic Electrical Engineering | Module 4: Magnetic Leakage Flux | Lecture 28 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/62lmfPki868', title: 'Basic Electrical Engineering | Module 4: B-H Curve | Lecture 29 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/_RJRbGOAeok', title: 'Basic Electrical Engineering | Important Identities for Numericals | Lecture 30 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/VNFhVAFmwRA', title: 'Basic Electrical Engineering | Numericals on Series Magnetic Circuits | Lecture 31 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/TTdq6VOZrOY', title: 'Basic Electrical Engineering | Numericals on Series Magnetic Circuits | Lecture 32 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/bHtPBMRMCFY', title: 'Basic Electrical Engineering | Numericals on Series Magnetic Circuits | Lecture 33 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/zG4sX8B8oLc', title: 'Basic Electrical Engineering | Questions on Series Magnetic Circuits | Lecture 35 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/X8iYF-YLAxM', title: 'Basic Electrical Engineering | DC Machines Syllabus Overview | Lecture 36 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/6NC5CyRNGmk', title: 'Basic Electrical Engineering | Introduction to DC Machines | Lecture 37 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/4yLREeRADiM', title: 'Basic Electrical Engineering | Construction of DC Machines | Lecture 38 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/MwplKjjbSKQ', title: 'Basic Electrical Engg | Faradayâ€™s Law of Electromagnetic Induction | Lecture 39 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/Jfg4egSEu0U', title: 'Basic Electrical Engineering | EMF Equation of DC Machine | Lecture 40 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/Bg02QxKTFdQ', title: 'Basic Electrical Engineering | Working Principle of DC Motor | Lecture 41 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/fH44mjp5yDg', title: 'Basic Electrical Engineering | Back EMF of DC Motor | Lecture 42 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/oSSGXyy3w8o', title: 'Basic Electrical Engineering | Torque Equation of DC Motor | Lecture 43 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/tNeT9YyFIpA', title: 'Basic Electrical Engineering | Starting of DC Motors | Lecture 44 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/iVuqZOFAYzg', title: 'Basic Electrical Engg | Classification of DC Motors & Series DC Motor | Lecture 45 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/epw4F_yTPJE', title: 'Basic Electrical Engineering | Shunt-Wound DC Motor | Lecture 46 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/9Tku7J1RZKI', title: 'Basic Electrical Engineering | Long-Shunt Compound DC Motor | Lecture 47 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/AavzL9OtaZA', title: 'Basic Electrical Engineering | Short-Shunt Compound DC Motor | Lecture 48 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/-KrYSwL402U', title: 'Basic Electrical Engineering | Classification of DC Generators | Lecture 49 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/YrITiqaBXf8', title: 'Basic Electrical Engineering | Shunt-Wound DC Generator | Lecture 50 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/eTs5qbBWExg', title: 'Basic Electrical Engineering | Compound DC Generator | Lecture 51 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/cnkspvfji24', title: 'Basic Electrical Engineering | Speed Control of DC Motor | Lecture 52 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/bgguSaK7I1A', title: 'Basic Electrical Engineering | Braking in DC Motor | Lecture 53 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/cg1KCZXUkac', title: 'Basic Electrical Engineering | Important Formulas for DC Machine | Lecture 54 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/fU6IKpQTvwk', title: 'Basic Electrical Engineering |Numericals on DC Machines | Part 1 | Lecture 55 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/g5qrkufDMWw', title: 'Basic Electrical Engineering |Numericals on DC Machines | Part 2 | Lecture 56 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/oqRk68iznuM', title: 'Basic Electrical Engineering |Numericals on DC Machines | Part 3 | Lecture 57 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/pCL7RBypd_s', title: 'Basic Electrical Engineering |Numericals on DC Machines | Part 4 | Lecture 58 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/q9XUsmPWLqI', title: 'Basic Electrical Engineering |Numericals on DC Machines | Part 5 | Lecture 59 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/daKz9wNlf1Q', title: 'Basic Electrical Engineering | Numericals on DC Machines | Part 6 | Lecture 60 |1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/JS3RxkUTP_A', title: 'Basic Electrical Engg | Introduction to Transformers | Syllabus Overview| Lecture 61 | 1st Year Engg' },
                { url: 'https://www.youtube.com/embed/YZKqcOJ7TwE', title: 'Basic Electrical Engineering | Introduction to Transformer | Lecture 62 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/vY-rQ0M56C4', title: 'Basic Electrical Engineering | Construction of Transformer | Lecture 63 | 1st Year Engineering' },
                { url: 'https://www.youtube.com/embed/429rDM2J5OI', title: 'Basic Electrical Engineering | Working Principle of Transformer | Lecture 64 | 1st Year Engineering' }
            ]
        }]
    },
    {
        id: 2, name: 'SEM 2', subjects: [{ name: 'Chemistry-1', pdfUrl: null }, { name: 'Mathematics-2A', pdfUrl: null }, {
            name: 'Programming for problem solving',
            pdfUrl: null,
            videos: [
                { url: 'https://www.youtube.com/embed/ADY5kEkapbs', title: 'AKTU Programming for Problem Solving  AKTU - UP B.Tech 1st Year Syllabus & Class Announcement' },
                { url: 'https://www.youtube.com/embed/t-M7UdfSXmU', title: 'Lec 1 | What is Computer? | Programming for Problem Solving AKTU B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/VFHc_LVrXF4', title: 'Lec 2 | What is Memory? | Programming for Problem Solving AKTU B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/JlaIx4LoLhw', title: 'Lec 3 | What is Processors? | Programming for Problem Solving AKTU B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/qjO4duKVZZs', title: 'Lec 4 | Hardware, Software & Type of Software | Programming for Problem Solving AKTU B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/cjY9zk-SMnE', title: 'Lec 5 | Input and Output Unit | Programming for Problem Solving AKTU B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/zqExDW5L7TE', title: 'Lec 6 | What is Operating System? | Programming for Problem Solving AKTU B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/UgV3_F1TYV8', title: 'Lec 7 | What is Language? | Programming for Problem Solving AKTU B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/cN2e-b49iK8', title: 'Lec 8 | Algorithm, Flowchart and Pseudocode | Programming for Problem Solving AKTU B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/ON-cs6a06dQ', title: 'Lec 9 | Introduction of C language | Programming for Problem Solving (AKTU)  B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/Sb_z2csal78', title: 'Lec 10 | Your First Program of  C language | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/ef4GX0hxGQg', title: 'Lec 11 | Tokens in C language | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/eXe3u5nrE2c', title: 'Lec 12 | Variables and Scope | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/4rpSKVAB310', title: 'Lec 1 | Introduction to Operators | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/LXe76eePESw', title: 'Lec 2 | Arithmetic Operators | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/J69VANYCPeA', title: 'Lec 3 | Rational Operators | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/tom6boYaUjY', title: 'Lec 4 | Logical Operators | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/wQpe6aEjMbk', title: 'Lec 5 | Assignment Operators | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/PTVVNEN9Krg', title: 'Lec 6 | Unary Operators | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/vfrc7E0gX-Q', title: 'Lec 7 | Bitwise Operator | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/PfgPTlB04co', title: 'Lec 8 | Operators Presidence | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/y-ZUoQOditg', title: 'Lec 1 | User Input In C Language | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/hXAKxZGq5JE', title: 'Lec 2 | Conditional Statement | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/WfOVuil6XMQ', title: 'Lec 3 | Loops Introduction | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/2f2L2pgi5fU', title: 'Lec 4 | Break Continue GoTo | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/AJGfpf4KO1E', title: 'Lec 5 | Practice of Conditional Loop & GoTo | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/fcyIirWt_Qc', title: 'Lec 6 | Array | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/kmOE1T-uFPc', title: 'Lec 7 | Char Array String | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/GrJWpUJb108', title: 'Lec 8 | String Methods | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/PXuSUN3gRaI', title: 'Lec 9 | User Defind Data Type Structure | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/U3M45RVIFYg', title: 'Lec 10 | User Defined Data Type Union Enum | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/JaJcOEekP6U', title: 'Lec 1 | Introduction To Function | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/sKl4r4OmX80', title: 'Lec 2 | Function Practice | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/h9eSWdiUpQw', title: 'Lec 3 | Recursion | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/LRm4o4G5EpQ', title: 'Lec 4 | Storage Class | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/7Gynfo8vu_o', title: 'Lec 5 | Linear Search and Binary Search | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/MRWdf7ibzZ4', title: 'Lec 6 | Sorting Bubble,Insertion,SelectionSort | Programming for Problem Solving (AKTU) BTech 1st yr' },
                { url: 'https://www.youtube.com/embed/1hI89l8stGk', title: 'Lec 1 | Pointer | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/mPVyVSpCWGs', title: 'Lec 2 | Pointer With Other Concept | Programming for Problem Solving (AKTU) B-Tech 1st year' },
                { url: 'https://www.youtube.com/embed/eE5xHsSGsts', title: 'Lec 3 | File Handling | Programming for Problem Solving (AKTU) B-Tech 1st year' }
            ]
        }, { name: 'English', pdfUrl: null }]
    },
    { id: 3, name: 'SEM 3', subjects: [{ name: 'Analog and digital electronics', pdfUrl: null }, { name: 'Data structure and algorithm', pdfUrl: null }, { name: 'Computer organization', pdfUrl: null }, { name: 'Linear algebra', pdfUrl: null }, { name: 'Economics for engineering', pdfUrl: null }] },
    {
        id: 4, name: 'SEM 4', subjects: [{
            name: 'Discrete maths',
            pdfUrl: null,
            videos: [
                { url: 'https://www.youtube.com/embed/wGLTV8MgLlA', title: 'Discrete Mathematics | Set Theory Explained from Scratch | By Dr. Gajendra Purohit' },
                { url: 'https://www.youtube.com/embed/1lDfp1j9yzA', title: 'Discrete Mathematics Lecture 2 | Principle of Mathematical Induction By Dr.Gajendra Purohit' },
                { url: 'https://www.youtube.com/embed/2QsVqsPrlm8', title: 'Discrete Mathematics Lecture 3 | VENN DIAGRAM Concept | Principle of Inclusion & Exclusion By GP Sir' },
                { url: 'https://www.youtube.com/embed/XDSO-lVDFxQ', title: 'Discrete Mathematics Lecture 4 | Relation Concept | Principle of Inclusion & Exclusion | By GP Sir' },
                { url: 'https://www.youtube.com/embed/qC2reWAo2mc', title: 'Discrete Mathematics Lecture 5 | Partial Order Relation | POSET in Discrete Mathematics By GP Sir' },
                { url: 'https://www.youtube.com/embed/VfvHMXEzwNQ', title: 'Discrete Mathematics Lecture 6 | What is Hasse Diagram | POSET in Discrete Mathematics By GP Sir' },
                { url: 'https://www.youtube.com/embed/a-O-ioYy1rI', title: 'Discrete Mathematics Lecture 7 | What is Pigeon Hole Principle | Pigeon Principle By GP Sir' },
                { url: 'https://www.youtube.com/embed/UCcaU7a5P-o', title: 'Discrete Mathematics Lecture 8 | Domain & Range Of Function  | One-One and Onto Function By GP Sir' },
                { url: 'https://www.youtube.com/embed/7FJ08NILBuA', title: 'Composite and Inverse Functions | Discrete Mathematics Lecture 9 | By Gp sir' },
                { url: 'https://www.youtube.com/embed/7S6jHzi8vkk', title: 'Propositional Logic | Conjunction, Disjunction & Negation | Discrete Mathematics | By Gp sir' },
                { url: 'https://www.youtube.com/embed/_bwgS5_Q7LQ', title: 'Propositional Logic 2 | Conditional & Biconditional | Discrete Mathematics | By GP Sir' },
                { url: 'https://www.youtube.com/embed/j018nHM-WSQ', title: 'Discrete Mathematics | CNF & DNF Explained | Propositional Logic 3 | By GP Sir' },
                { url: 'https://www.youtube.com/embed/mqHWXeg03Ew', title: 'Propositional Logic 4 | ARGUMENT | Discrete Mathematics' },
                { url: 'https://www.youtube.com/embed/T9ybt-fVMbE', title: 'Finite State Machine - FSM Design | Discrete Mathematics | Digital Electronics' },
                { url: 'https://www.youtube.com/embed/b52g2Mv5nqE', title: 'Finite State Machine | Equivalent State & Minimize Finite State Machine | Discrete Mathematics' },
                { url: 'https://www.youtube.com/embed/ggjXne5ONBs', title: 'Finite State Automata | Deterministic & Non Deterministic Finite Automata | Discrete Mathematics' },
                { url: 'https://www.youtube.com/embed/HipVU5vz3Q8', title: 'Graph Theory | Overview & Basic Terminology Of Graph Theory | Discrete Mathematics  By GP Sir' },
                { url: 'https://www.youtube.com/embed/NzBjBE27NcE', title: 'Bipartite, Regular & Complete Graphs | Graph Theory | Discrete Mathematics | By GP Sir' },
                { url: 'https://www.youtube.com/embed/17erhldpZ8E', title: 'Graph Theory | Matrix Representation of Graph in Graph Theory | Discrete Mathematics By GP Sir' },
                { url: 'https://www.youtube.com/embed/mAaLIiSmI08', title: 'Graph Theory | Graph Isomorphism of Graph in Graph Theory | Discrete Mathematics By GP Sir' },
                { url: 'https://www.youtube.com/embed/tuitCMLwPAE', title: 'Graph Theory | Eulerian Graph & Hamiltonian Graph - Walk,Trail,Path | Discrete Mathematics by GP Sir' },
                { url: 'https://www.youtube.com/embed/iOu3PXv5L6w', title: 'Weighted Graph & Shortest Path | Graph Theory | Discrete Mathematics | By GP Sir' },
                { url: 'https://www.youtube.com/embed/HKRFK8W5JlE', title: 'Graph Theory | Graph Coloring & Chromatic Number of Graph | Discrete Mathematics by GP Sir' },
                { url: 'https://www.youtube.com/embed/sx8BVee3k2c', title: 'Graph Theory | Spanning Tree & Binary Tree | Discrete Mathematics by GP Sir' },
                { url: 'https://www.youtube.com/embed/f30rxGvPWPo', title: "Graph Theory | Minimal Spanning Tree, Kruskal's & Prim's  Algorithm | Discrete Mathematics by GP Sir" },
                { url: 'https://www.youtube.com/embed/1sZxmHICwUU', title: 'Recurrence Relation | Solution of Recurrence Relation | Discrete Mathematics by Gp sir' },
                { url: 'https://www.youtube.com/embed/TLN76vdZGoY', title: 'Numeric Function and Generating Function | Discrete Mathematics by Gp sir' },
                { url: 'https://www.youtube.com/embed/lptP52JqCUg', title: 'Numeric Function and Generating Function | Discrete Mathematics in English By Gp sir' },
                { url: 'https://www.youtube.com/embed/I5x4t5s5r9I', title: 'Recurrence Relation | Solution of Recurrence Relation | Discrete Mathematics in English By Gp sir' },
                { url: 'https://www.youtube.com/embed/zv-WUm1-8w0', title: "Minimal Spanning Tree, Kruskal's & Prim's Algorithm | Discrete Mathematics in English By GP Sir" },
                { url: 'https://www.youtube.com/embed/tjVcBxbcY6Q', title: 'Spanning Tree & Binary Tree | Graph Theory | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/At-tZ9pKSBE', title: 'Graph Coloring & Chromatic Number of Graph | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/pEdILyMY-DM', title: 'Weighted Graph & Shortest Path with Examples | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/cgAqzqIY1dk', title: 'Eulerian Graph & Hamiltonian Graph - Walk, Trail, Path | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/mWcJteB91Ik', title: 'Graph Isomorphism of Graph in Graph Theory | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/yqf5UoDgf_w', title: 'Matrix Representation of Graph in Graph Theory | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/n7Xo07mUDo4', title: 'Types of Graph - Bigraph, Regular Graph, Complete Graph | Discrete Mathematics in English by GP Sir' },
                { url: 'https://www.youtube.com/embed/3h9ZbgWZ0mM', title: 'Overview & Basic Terminology of Graph Theory | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/Wc6GNVvRBIs', title: 'FSA | Deterministic & Non Deterministic Finite Automata | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/3ozWCMy_9rc', title: 'FSM | Equivalent State & Minimize Finite State Machine | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/lCL_vnss_4o', title: 'Finite State Machine - FSM Design | Digital Electronics | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/MJRESm7Ja3U', title: 'Propositional Logic 4 | ARGUMENT | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/8zi34uS4Pvs', title: 'Propositional Logic 3 | CNF & DNF | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/NO0eaxqDWrE', title: 'Propositional Logic 2 | Conditional & Biconditional | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/G4TBjp9KxRA', title: 'Propositional Logic | Conjunction Disjunction & Negation | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/ITGRojy4QnY', title: 'Composite and Inverse Functions | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/lslhRfzGeQQ', title: 'Domain & Range Of Function | One-One and Onto Function | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/oJTRMzISfOE', title: 'What is Pigeon Hole Principle | Pigeon Principle | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/7avIfy-Qk1o', title: 'Hasse Diagram | POSET in Discrete Mathematics | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/QfMyE0bKiCk', title: 'Partial Order Relation | POSET in Discrete Mathematics | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/k010CZXEy2E', title: 'Relation Concept | Domain & Range Equivalence Relation | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/yopPwGxM5lc', title: 'Venn Diagram Concept | Principle of Inclusion & Exclusion | Discrete Mathematics English by GP Sir' },
                { url: 'https://www.youtube.com/embed/COHSSvyb0aA', title: 'Principle of Mathematical Induction | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/3xb7TWqsdEU', title: 'Overview & Concept of Set Theory | Discrete Mathematics in English By GP Sir' },
                { url: 'https://www.youtube.com/embed/Wcw2emrTZyI', title: 'Discrete Mathematics in One Shot : All Concept & Example | Part 1 | B.Tech & B.Sc | GP Sir' }
            ]
        }, {
            name: 'Artificial intelligence',
            pdfUrl: null,
            videos: [
                { url: 'https://www.youtube.com/embed/saNiKk06f1Y', title: 'Introduction to Artificial Intelligence in Hindi | What is Artificial Intelligence in Hindi ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/U4t1qFteDjs', title: 'Applications of Artificial Intelligence ( AI ) in Hindi | Artificial Intelligence and Soft Computing' },
                { url: 'https://www.youtube.com/embed/Yp_EUYtNBb8', title: 'What is an Agent in Artificial Intelligence in Hindi | Artificial Intelligence & Soft Computing ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/WNrymh1jzGk', title: 'Types / Structure of agents in artificial intelligence in Hindi ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/LAkscQo_Cak', title: 'Learning Agent in Artificial Intelligence [ AI ] in Hindi' },
                { url: 'https://www.youtube.com/embed/s0pBNBGhAss', title: 'What are Intelligent Agents in Artificial Intelligence in Hindi ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/PLOtEiTjSt8', title: 'Problem Solving Agents in artificial intelligence in Hindi ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/SE8kwTr-nmc', title: 'What is Rational Agent in Artificial Intelligence in Hindi ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/n8z9HNV__OA', title: 'PEAS properties of agent in AI [ Artificial Intelligence ] ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/y3k-Cqgo3_k', title: 'What is Computing? [ In Hindi ] ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/Supt_9NuyPQ', title: 'What is Hard Computing? [ In Hindi ] ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/uild0fffeZc', title: 'Hard Computing vs Soft Computing in Artificial Intelligence in Hindi' },
                { url: 'https://www.youtube.com/embed/ZjPXeJaGEus', title: 'Uninformed search in artificial intelligence in Hindi ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/v6aD3bS90MY', title: 'Breadth First Search [ BFS ] in artificial intelligence * With Algorithm * ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/axtcFOsKlGM', title: 'Depth First Search in Artificial Intelligence in Hindi * With Algorithm *' },
                { url: 'https://www.youtube.com/embed/v3GCQ1Y-1dI', title: 'Depth Limited Search in Artificial Intelligence in Hindi' },
                { url: 'https://www.youtube.com/embed/ubsBoqXnvfE', title: 'Iterative Deepening Depth First Search in Artificial Intelligence in Hindi ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/bxtHSQzrM6A', title: 'Breadth First Search vs Depth First Search in Hindi * BFS vs DFS in Hindi *' },
                { url: 'https://www.youtube.com/embed/GZS6UFrzoTo', title: 'Bidirectional Search in Artificial Intelligence in Hindi' },
                { url: 'https://www.youtube.com/embed/y2mURT15rgQ', title: 'Uniform Cost Search in Artificial Intelligence in Hindi * With solved examples *' },
                { url: 'https://www.youtube.com/embed/MboFR7C8gNQ', title: 'Best First Search Algorithm in Artificial Intelligence in Hindi ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/1w-2fJAYNmE', title: 'Hill Climbing in Artificial Intelligence in Hindi ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/pZO1CwGsHzY', title: 'A* Algorithm ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/E48Hn3nfCqg', title: 'Heuristic Search & Function in Artificial Intelligence in Hindi ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/r14GPj1YcCQ', title: '8 Puzzle problem in Artificial Intelligence in Hindi' },
                { url: 'https://www.youtube.com/embed/KX09yGiPW70', title: 'Vacuum Cleaner Problem in Artificial Intelligence in Hindi' },
                { url: 'https://www.youtube.com/embed/PWly9QlfgXs', title: 'Water Jug Problem ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/SHfP8SPOEEw', title: 'WUMPUS World Problem in Artificial Intelligence' },
                { url: 'https://www.youtube.com/embed/g6W_s-QTILc', title: 'Min Max Algorithm ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/6qJtngq24r8', title: 'Alpha Beta Pruning ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/a_bXNyCR5Vs', title: 'Knowledge Based Agents in Artificial Intelligence in Hindi' },
                { url: 'https://www.youtube.com/embed/ItXMQj06MEo', title: 'Propositional Logic in Artificial Intelligence in Hindi | Knowledge Representation' },
                { url: 'https://www.youtube.com/embed/wgb9_BJhaT0', title: 'First Order Predicate Logic ( FOL ) in Artificial Intelligence in Hindi | Knowledge Representation' },
                { url: 'https://www.youtube.com/embed/pkLcCto83u0', title: 'Resolution in Artificial Intelligence ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/97HCQqvhK0Y', title: 'Types of Machine Learning | Supervised, Unsupervised, Reinforcement & Semi Supervised Learning ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/6cmSTo7QNew', title: 'What is Fuzzy Logic in Soft Computing in Hindi ðŸ”¥ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/E3W14t3tkhw', title: 'Basic steps of Natural Language Processing' },
                { url: 'https://www.youtube.com/embed/bYHvS-jad1Y', title: 'Levels of NLP ðŸ”¥' },
                { url: 'https://www.youtube.com/embed/SaQBPugqYh0', title: 'Applications of Robotics ðŸ”¥' }
            ]
        }, { name: 'Optimization technique', pdfUrl: null }, {
            name: 'Design and analysis of algorithm',
            pdfUrl: null,
            videos: [
                { url: 'https://www.youtube.com/embed/u8JZ9gU5o4g', title: 'L-1.1: Introduction to Algorithm & Syllabus Discussion for GATE/NET & Placements Preparation | DAA' },
                { url: 'https://www.youtube.com/embed/itbkP50iggM', title: 'L-1.2: What is Algorithm | How to Analyze an Algorithm | Priori vs Posteriori Analysis | DAA' },
                { url: 'https://www.youtube.com/embed/7dz8Iaf_weM', title: 'L-1.3: Asymptotic Notations | Big O | Big Omega | Theta Notations | Most Imp Topic Of Algorithm' },
                { url: 'https://www.youtube.com/embed/OLttwv_4Ltw', title: 'L-1.4: Various Properties of Asymptotic Notation with Example | Algorithm | DAA' },
                { url: 'https://www.youtube.com/embed/19N3gWGBh5E', title: 'L-1.5: Comparison of Various Time Complexities | Different types in Increasing Order| Must Watch' },
                { url: 'https://www.youtube.com/embed/gBz44smaa9A', title: 'L-1.6: Time Complexities of all Searching and Sorting Algorithms in 10 minute | GATE & other Exams' },
                { url: 'https://www.youtube.com/embed/EH8wQaRI6YE', title: 'L-1.7: Question#1 on Comparison of Various Time Complexities | GATE Questions' },
                { url: 'https://www.youtube.com/embed/tVJdWy5NKW0', title: 'L-1.8: Question#2 on Comparison of Various Time Complexities |  GATE Questions' },
                { url: 'https://www.youtube.com/embed/NW-naslChdo', title: 'L-2.1: What is Recurrence Relation| How to Write Binary Search Recurrence Relation|How we Solve them' },
                { url: 'https://www.youtube.com/embed/x0n75VFd31U', title: 'L-2.2: Recurrence Relation [ T(n)= T(n/2) + c]  | Substitution Method | Algorithm' },
                { url: 'https://www.youtube.com/embed/icS-e8RaCyo', title: 'L-2.3: Recurrence Relation [ T(n)= n*T(n-1) ] | Substitution Method | Algorithm' },
                { url: 'https://www.youtube.com/embed/VHGisohk3Ck', title: 'L-2.4: Recurrence Relation [ T(n)= 2T(n/2) +n] | Substitution Method | Algorithm' },
                { url: 'https://www.youtube.com/embed/JCX8noGdY7k', title: 'L-2.5: Recurrence Relation [ T(n)= T(n-1) +logn] | Substitution Method | Algorithm' },
                { url: 'https://www.youtube.com/embed/FBKjvXGGCJM', title: 'L-2.6: Recurrence Relation [ T(n)= 8T(n/2) + n^2 ] | Master Theorem | Example#1 | Algorithm' },
                { url: 'https://www.youtube.com/embed/nNabmfua14c', title: 'L-2.7: Recurrence Relation [ T(n)= T(n/2) +c] | Master Theorem | Example-2 | Algorithm' },
                { url: 'https://www.youtube.com/embed/gazsHlpcfCE', title: 'L-2.8: Recurrence Relation T(n)=T(âˆšn)+logn | Master Theorem' },
                { url: 'https://www.youtube.com/embed/bJg_sv7PV-g', title: 'L-2.9: Recurrence Relation [T(n)= 2T(n/2) +cn] | Recursive Tree method | Algorithm' },
                { url: 'https://www.youtube.com/embed/zeVYepdQ9lY', title: 'L-2.10: Recurrence Relation [T(n)= 3T(n/4) +cn^2] | Recursive Tree method | Algorithm' },
                { url: 'https://www.youtube.com/embed/I8w2XN0w-fQ', title: 'L-3.0: Divide and Conquer | Algorithm' },
                { url: 'https://www.youtube.com/embed/tWCaFVJMUi8', title: 'L-3.1: How Quick Sort Works | Performance of Quick Sort with Example | Divide and Conquer' },
                { url: 'https://www.youtube.com/embed/eN4RBi4pMvI', title: 'L-3.2: Performance of Quick Sort | Worst Case Time Complexity with Example | Algorithm' },
                { url: 'https://www.youtube.com/embed/tn9hxD8gx2M', title: 'L-3.3: How Merge Sort Works?? Full explanation with example' },
                { url: 'https://www.youtube.com/embed/aeI8GGtiLGg', title: 'L -3.4: Merge Sort Pseudocode | Merge Sort with example' },
                { url: 'https://www.youtube.com/embed/Ms8g8w-6r2Q', title: 'L-3.5: Imp. Question on Merge Sort | Divide and Conquer | Algorithm' },
                { url: 'https://www.youtube.com/embed/re9ytVtt5zg', title: 'L-3.6: How Bubble Sort Works | Performance of Bubble Sort | All Imp Points with Example | Algorithm' },
                { url: 'https://www.youtube.com/embed/s9fmGjFY1v0', title: 'L-3.7: Insertion Sort | Time Complexity Analysis | Stable Sort | Inplace Sorting' },
                { url: 'https://www.youtube.com/embed/Lrd1QaKyok4', title: 'L-3.8: Selection Sort | Time Complexity(Best, Avg & Worst) Analysis | Stable or Not | Inplace or Not' },
                { url: 'https://www.youtube.com/embed/9QSgBO9yjKU', title: 'L-3.9: Radix Sort | Easiest explanation with example' },
                { url: 'https://www.youtube.com/embed/mowMVn9wTnE', title: 'L-3.10: Counting Sort | Easiest explanation with example' },
                { url: 'https://www.youtube.com/embed/E9OccfF9mpI', title: 'L-3.11: Bucket Sort | Easiest explanation with examples | Time Complexity analysis with Pseudocode' },
                { url: 'https://www.youtube.com/embed/I_JuQ5ayPmc', title: 'L-3.12: Introduction to Trees (Binary Tree, Almost Complete Binary Tree, Full BT, Complete BT, BST)' },
                { url: 'https://www.youtube.com/embed/uuot9ItgTEI', title: 'L-3.13: Introduction to Heap Tree with examples | Max Min Heap' },
                { url: 'https://www.youtube.com/embed/KzXpfxRzVQM', title: 'L-3.14: Insertion in Heap Tree | Max-Heap & Min-Heap Creation | Time Complexities' },
                { url: 'https://www.youtube.com/embed/7gWrUhQxFIU', title: 'L-3.15: Imp Question on Max Heap | GATE Question on Max/Min Heap | Algorithm' },
                { url: 'https://www.youtube.com/embed/8noP3YjjJCM', title: 'L-3.16: Build Heap in O(n) time complexity | Heapify Method | Full Derivation with example' },
                { url: 'https://www.youtube.com/embed/4GsxDWMI7tQ', title: 'L-3.17: Deletion in Heap tree | Time complexity' },
                { url: 'https://www.youtube.com/embed/nJ6FdAIr_6g', title: 'L-3.18: Heap sort with Example | Heapify Method' },
                { url: 'https://www.youtube.com/embed/v0eQ4nXJjsk', title: 'L-4.1: Introduction to Greedy Techniques With Example | What is Greedy Techniques' },
                { url: 'https://www.youtube.com/embed/M79iHjAG1tg', title: 'L-4.2: Knapsack Problem With Example| Greedy Techniques| Algorithm' },
                { url: 'https://www.youtube.com/embed/uDS8AkTAcIU', title: 'L-4.3: Huffman Coding Algorithm in Hindi with Example | Greedy Techniques(Algorithm)' },
                { url: 'https://www.youtube.com/embed/ocFO1rmh4Zc', title: 'L-4.4: Huffman Coding Question in Greedy Technique | Imp Question for all competitive exams' },
                { url: 'https://www.youtube.com/embed/Tpp7o0jQ-8w', title: 'L-4.5: Job Sequencing Algorithm with Example | Greedy Techniques' },
                { url: 'https://www.youtube.com/embed/C7me2iKbty4', title: 'L-4.6: Optimal Merge Pattern using Greedy Method in Hindi | Algorithm' },
                { url: 'https://www.youtube.com/embed/h6cUkkaKNHw', title: 'L-4.7: What is Spanning Tree with Examples in Hindi | Algorithm' },
                { url: 'https://www.youtube.com/embed/huQojf2tevI', title: 'L-4.8: Kruskal Algorithm for Minimum Spanning Tree in Hindi | Algorithm' },
                { url: 'https://www.youtube.com/embed/_KX8GDvRzBc', title: "L-4.9: Prim's Algorithm for Minimum Cost Spanning Tree | Prims vs Kruskal" },
                { url: 'https://www.youtube.com/embed/Gd92jSu_cZk', title: "L-4.10: Dijkstra's Algorithm - Single Source Shortest Path - Greedy Method" },
                { url: 'https://www.youtube.com/embed/_0s2e5SqhSk', title: "L-4.11: Dijkstra's Algorithm Analysis | Time Complexity | Pseudocode Explanation" },
                { url: 'https://www.youtube.com/embed/R3g2SSlyY_0', title: 'L-4.12: Why does Dijkstra fail on Negative Weights?? Full Explanation with examples' },
                { url: 'https://www.youtube.com/embed/SiI03wnREt4', title: "L-4.13: Bellman Ford Algorithm | Dijkstra's Vs Bellman Ford | Single Source Shortest Path" },
                { url: 'https://www.youtube.com/embed/0hXj05XXT7M', title: 'L-4.14: Bellman Ford pseudo code and Time complexity | Single Source Shortest Path' },
                { url: 'https://www.youtube.com/embed/N2P7w22tN9c', title: 'L-4.15: BFS & DFS | Breadth First Search | Depth First Search | Graph Traversing | DAA' },
                { url: 'https://www.youtube.com/embed/0BhhiQGDbEA', title: 'L-5.1: Introduction to Dynamic Programming | Greedy Vs Dynamic Programming | Algorithm(DAA)' },
                { url: 'https://www.youtube.com/embed/LveF2qwHrqU', title: 'L-5.2: 0/1 Knapsack failed using Greedy approach' },
                { url: 'https://www.youtube.com/embed/i8NqAEsZn54', title: 'L-5.3: 0/1 Knapsack Problem |Dynamic Programming |Recursive Equation |Recursion Tree Time Complexity' },
                { url: 'https://www.youtube.com/embed/3QiSyc7KyC4', title: 'L-5.4: Traveling Salesman Problem | Dynamic Programming' },
                { url: 'https://www.youtube.com/embed/MLSy2_iQdmY', title: 'L-5.5: Sum of Subsets Problem | Dynamic Programming' },
                { url: 'https://www.youtube.com/embed/PE1wsnvbquA', title: 'L-5.6: Multistage Graph | Dynamic Programming' },
                { url: 'https://www.youtube.com/embed/c5vQS40VBcU', title: 'L-5.7: Introduction to All Pair Shortest Path (Floyd Warshall Algorithm)' },
                { url: 'https://www.youtube.com/embed/pgNE06YbDZ8', title: 'L-5.8: Floyd Warshall Working with example | All Pair Shortest Path Algorithm' },
                { url: 'https://www.youtube.com/embed/HAFAD8XbXps', title: 'L-5.9: Floyd Warshall Time & Space complexity | All Pair Shortest Path' },
                { url: 'https://www.youtube.com/embed/W5q0xgxmRd8', title: 'L-6.1: What is hashing with example | Hashing in data structure' },
                { url: 'https://www.youtube.com/embed/j612Fj-mgCY', title: 'L-6.2: Collision Resolution Techniques in Hashing | What are the collision resolution techniques?' },
                { url: 'https://www.youtube.com/embed/hmMYPZ5wLX0', title: 'L-6.3: Chaining in Hashing | What is chaining in hashing with examples' },
                { url: 'https://www.youtube.com/embed/ZEyPqqRTO00', title: 'L-6.4: Linear Probing in Hashing with example' },
                { url: 'https://www.youtube.com/embed/go45eeMrwA4', title: 'L-6.5: Imp Question on Hashing | Linear Probing for Collision in Hash Table | GATE Questions' },
                { url: 'https://www.youtube.com/embed/-yQ2Kj-Jn0A', title: 'L-6.6: Quadratic Probing in Hashing with example' },
                { url: 'https://www.youtube.com/embed/1P7ygNSe9lY', title: 'L-6.7: Double Hashing | Collision Resolution Technique' },
                { url: 'https://www.youtube.com/embed/3tkcfvCNtM8', title: 'L- 6.8:Topological Sorting with examples | Topological Sorting using DFS' },
                { url: 'https://www.youtube.com/embed/96owfLr89Lk', title: "L-6.9:Kahn's Algorithm | Topological Sorting | DAA | Imp for Placements" },
                { url: 'https://www.youtube.com/embed/XZbrmetb9VE', title: 'Lec-41: Branch & Bound Algorithm with Example | Easiest Explanation of B&B with example' },
                { url: 'https://www.youtube.com/embed/CwM-Mv0Bm4Y', title: 'Lec-42 : 0/1 Knapsack using Branch and Bound with example' },
                { url: 'https://www.youtube.com/embed/2jhN6aazfSQ', title: 'Shortcut for SwapsðŸ” in BubbleðŸ«§ SortingðŸ“¶| Best Case | Worst Case' },
                { url: 'https://www.youtube.com/embed/g6hr8B3OWio', title: 'Optimized Bubble Sort | Best Case | O(n) Time Complexity | Sorting Algorithms |DAA' },
                { url: 'https://www.youtube.com/embed/EnIuY1GpG3g', title: 'Recurrence Relation [T(n) = 2T(n/2) + 2] | Min-Max Algorithm' },
                { url: 'https://www.youtube.com/embed/rJAsiBW0oZ0', title: 'Min-Max Algorithm without Divide & ConquerðŸ† | Linear Approach | Find Max & Min' },
                { url: 'https://www.youtube.com/embed/g8DJiGWoQmk', title: 'Min Max Algorithm with Divide & ConquerðŸ†' },
                { url: 'https://www.youtube.com/embed/1lqoJ-NSmDE', title: 'Time complexity and Comparison of All Data Structures' },
                { url: 'https://www.youtube.com/embed/lV0Ls4NGYWY', title: 'Bubble Sort Pseudocode | Performance & Time Complexity' }
            ]
        }, { name: 'Biology', pdfUrl: null }, { name: 'Environmental science', pdfUrl: null }]
    },
    {
        id: 5, name: 'SEM 5', subjects: [{ name: 'Probability and Statistics', pdfUrl: 'https://drive.google.com/file/d/1zCa4wSN0BP3dX8iibBbhQMqagXqhfezV/preview' }, {
            name: 'Operating system',
            pdfUrl: null,
            videos: [
                { url: 'https://www.youtube.com/embed/bkSWJJZNgf8', title: 'Lec-0:Operating System Syllabus Discussion for all College/University & Competitive exams (GATE,NET)' },
                { url: 'https://www.youtube.com/embed/WJ-UaAaumNA', title: 'L-1.1: Introduction to Operating System and its Functions with English Subtitles' },
                { url: 'https://www.youtube.com/embed/povNcHSasgs', title: 'L-1.2: Batch Operating System | Types of Operating System' },
                { url: 'https://www.youtube.com/embed/3MqyDWDpZoI', title: 'L-1.3: Multiprogramming and Multitasking Operating System in Hindi with real life examples' },
                { url: 'https://www.youtube.com/embed/YQZbIT9FcUk', title: 'L-1.4: Types of OS(Real Time OS, Distributed, Clustered & Embedded OS)' },
                { url: 'https://www.youtube.com/embed/2dJdHMpCLIg', title: 'L-1.5: Process States in Operating System| Schedulers(Long term,Short term,Medium term)' },
                { url: 'https://www.youtube.com/embed/-Mq8Mm_NGxI', title: 'L-1.6: Imp Linux Commands(Operating System) | Must Watch for College/University & Competitive exams' },
                { url: 'https://www.youtube.com/embed/tWPa-rZiGM8', title: 'L-1.7: System Calls in Operating system and its types in Hindi' },
                { url: 'https://www.youtube.com/embed/ixq5cpdEO2Q', title: 'L-1.8: Fork System call with Example | Fork() system call questions' },
                { url: 'https://www.youtube.com/embed/uMMvYLB4cys', title: 'L-1.9: Questions on Fork System Call With Explanation | Operating System' },
                { url: 'https://www.youtube.com/embed/8duV1LLHHJU', title: 'L-1.10: User mode and Kernel mode in operating system in hindi' },
                { url: 'https://www.youtube.com/embed/ITc09gOrqZk', title: 'L-1.11: Process Vs Threads in Operating System' },
                { url: 'https://www.youtube.com/embed/-NONm-Jq34Y', title: 'L-1.12: User Level Vs Kernel Level Thread in Operating System | All Imp Points' },
                { url: 'https://www.youtube.com/embed/zFnrUVqtiOY', title: 'L-2.1: Process Scheduling Algorithms (Preemption Vs Non-Preemption) | CPU Scheduling in OS' },
                { url: 'https://www.youtube.com/embed/n7Owxwfr6Ko', title: 'L-2.2: What is Arrival, Burst, Completion, Turnaround, Waiting and Response time in CPU Scheduling' },
                { url: 'https://www.youtube.com/embed/MZdVAVMgNpA', title: 'L-2.3: First Come First Serve(FCFS) CPU Scheduling Algorithm with Example' },
                { url: 'https://www.youtube.com/embed/VCIVXPoiLpU', title: 'L-2.4: Shortest Job First(SJF) Scheduling  Algorithm with  Example | Operating System' },
                { url: 'https://www.youtube.com/embed/hoN7_VMzw_g', title: 'L-2.5: Shortest Remaining Time First (SJF With Preemption) Scheduling Algorithm with  Example | OS' },
                { url: 'https://www.youtube.com/embed/kbfCRoNAPbY', title: 'L-2.6: Question on Shortest Job First(SJF) with Preemption Scheduling Algorithm' },
                { url: 'https://www.youtube.com/embed/TxjIlNYRZ5M', title: 'L-2.7: Round Robin(RR) CPU Scheduling Algorithm with  Example' },
                { url: 'https://www.youtube.com/embed/rsDGfFxSgiY', title: 'L-2.8: Pre-emptive Priority  Scheduling Algorithm with  Example | Operating System' },
                { url: 'https://www.youtube.com/embed/0T5PlFVA9_k', title: 'L-2.9: Example of Mix Burst Time(CPU & I/O both) in CPU Scheduling | Tough Question' },
                { url: 'https://www.youtube.com/embed/hBPYP0ZEvS8', title: 'L-2.10: Multi Level Queue Scheduling | Operating System' },
                { url: 'https://www.youtube.com/embed/-94WGbrWveI', title: 'L-2.11: Multilevel Feedback Queue Scheduling | Operating System' },
                { url: 'https://www.youtube.com/embed/3Eaw1SSIqRg', title: 'L-3.1: Process Synchronization | Process Types | Race Condition | Operating System-1' },
                { url: 'https://www.youtube.com/embed/iMD1Z3f9ioI', title: 'L-3.2: Producer Consumer Problem | Process Synchronization Problem in Operating System' },
                { url: 'https://www.youtube.com/embed/16NMm0jvu2w', title: 'L-3.3: Printer-Spooler Problem | Process Synchronization Problem in Operating System' },
                { url: 'https://www.youtube.com/embed/qMQsd7Iy5jo', title: 'L-3.4: Critical Section Problem |  Mutual Exclusion, Progress and Bounded Waiting | Operating System' },
                { url: 'https://www.youtube.com/embed/TrV_dOX_YHw', title: 'L-3.5: LOCK Variable in OS | Process Synchronization' },
                { url: 'https://www.youtube.com/embed/9hzoO4hBXFw', title: 'L-3.6: Test and Set Instruction in OS | Process Synchronization' },
                { url: 'https://www.youtube.com/embed/kMlJT1BDIMg', title: 'L-3.7: Turn Variable | Strict Alteration Method | Process Synchronization' },
                { url: 'https://www.youtube.com/embed/eoGkJWgxurQ', title: 'L-3.8: Semaphores | Wait, Signal Operation | Counting Semaphore | Example| Operating system' },
                { url: 'https://www.youtube.com/embed/l5-3mbBV1BQ', title: 'L-3.9: What is Binary Semaphore | Easiest Explanation | Operating system' },
                { url: 'https://www.youtube.com/embed/Tav67viXmpA', title: 'L-3.10: Practice Question on Binary Semaphore in Operating System' },
                { url: 'https://www.youtube.com/embed/hh9g5kKl_aE', title: 'L-3.11: Solution of Producer Consumer Problem using Semaphore | Operating System' },
                { url: 'https://www.youtube.com/embed/Zdzp5k3eSYg', title: 'L-3.12: Solution of Readers-writers  Problem using Binary semaphore' },
                { url: 'https://www.youtube.com/embed/HHoB2t_B6MI', title: 'L-3.13: Dining philosophers Problem and Solution using Semaphore in Operating System' },
                { url: 'https://www.youtube.com/embed/rWFH6PLOIEI', title: 'L-4.1: DEADLOCK concept | Example | Necessary condition | Operating System' },
                { url: 'https://www.youtube.com/embed/BW74JYB3QOM', title: 'L-4.2: Resource Allocation Graph in Deadlock | Single Instance with example | Operating System' },
                { url: 'https://www.youtube.com/embed/hJhB2ddOQtg', title: 'L-4.3: Multi-Instance Resource Allocation Graph with Example | Operating System' },
                { url: 'https://www.youtube.com/embed/pPM9Ajqmy_4', title: 'L-4.4: Deadlock Handling Methods and Deadlock Prevention | Operating System' },
                { url: 'https://www.youtube.com/embed/7gMLNiEz3nw', title: "L-4.5: Deadlock Avoidance Banker's Algorithm with Example |With English Subtitles" },
                { url: 'https://www.youtube.com/embed/k8BHyy6gBls', title: "L-4.6: GATE 2018 Question on Banker's Algorithm | Deadlock avoidance | Operating System" },
                { url: 'https://www.youtube.com/embed/mGBjd2WoODs', title: 'L-4.7: Question Explaination on Deadlock | Operating System' },
                { url: 'https://www.youtube.com/embed/6uEf_F1S-Jo', title: 'L-4.8: GATE 2018 Question Explaination on deadlock | Operating system' },
                { url: 'https://www.youtube.com/embed/eESIFJz7mJw', title: 'L-5.1: Memory Management and Degree of Multiprogramming | Operating System' },
                { url: 'https://www.youtube.com/embed/FrTttJLN7Kw', title: 'L-5.2: Memory management  Techniques | Contiguous and non-Contiguous | Operating System' },
                { url: 'https://www.youtube.com/embed/bK-VhQA512c', title: 'L-5.3: Internal Fragmentation | Fixed  size Partitioning | Memory management | Operating System' },
                { url: 'https://www.youtube.com/embed/JdPmsrYqRDY', title: 'L-5.4: Variable size Partitioning |  Memory management | Operating System' },
                { url: 'https://www.youtube.com/embed/N3rG_1CEQkQ', title: 'L-5.5: First Fit, Next Fit, Best Fit, Worst fit Memory Allocation | Memory Management | OS' },
                { url: 'https://www.youtube.com/embed/W7wDlABjCQI', title: 'L-5.6: GATE Question Solved on First Fit,Best Fit and Worst fit Memory Allocation | Operating System' },
                { url: 'https://www.youtube.com/embed/XOFTINaUZt8', title: 'L-5.7: GATE 2007 Question Solved on First Fit, Best Fit and Worst fit with timeline | OS' },
                { url: 'https://www.youtube.com/embed/I2TbCGNv1xQ', title: 'L-5.8: Need of Paging | Memory Management | Operating System' },
                { url: 'https://www.youtube.com/embed/6c-mOFZwP_8', title: 'L-5.9: What is Paging | Memory management |  Operating System' },
                { url: 'https://www.youtube.com/embed/30P73tWmU0s', title: 'L-5.10: Question Explanation on Logical address and Physical address space | Operating System' },
                { url: 'https://www.youtube.com/embed/L80DakYu4uw', title: 'L-5.11: Question Explanation on Paging | Memory Management | Operating System' },
                { url: 'https://www.youtube.com/embed/JyPMJnnkNmQ', title: 'L-5.12: Page Table Entries | Format of Page Table | Operating System' },
                { url: 'https://www.youtube.com/embed/PiEq1CoP0ds', title: 'L-5.13: 2-Level Paging in Operating System | Multilevel Paging' },
                { url: 'https://www.youtube.com/embed/spApKfUa8BI', title: 'L-5.14: Inverted paging | Memory Management | Operating System' },
                { url: 'https://www.youtube.com/embed/ucNJMcX-duE', title: 'L-5.15: Paging Questions in Operating System(OS) | Imp Question for all competitive exams' },
                { url: 'https://www.youtube.com/embed/IyWaK8pbN6A', title: 'L-5.16: What is Thrashing | Operating System' },
                { url: 'https://www.youtube.com/embed/dz9Tk6KCMlQ', title: 'L-5.17: Segmentation Vs Paging | Segmentation Working | Operating system' },
                { url: 'https://www.youtube.com/embed/Quj-Goz4VMA', title: 'L-5.18: Overlay | Memory Management | Operating system' },
                { url: 'https://www.youtube.com/embed/o2_iCzS9-ZQ', title: 'L-5.19: Virtual Memory | Page fault | Significance of virtual memory | Operating System' },
                { url: 'https://www.youtube.com/embed/Z2T2vnyZl0o', title: 'L-5.20: Translation Lookaside Buffer(TLB) in Operating System in Hindi' },
                { url: 'https://www.youtube.com/embed/Z4vzWxCcDCY', title: 'L-5.21: Numerical on Translation Lookaside Buffer (TLB) | Operating System' },
                { url: 'https://www.youtube.com/embed/8rcUs5RutX0', title: 'L-5.22: Page Replacement Introduction | FIFO Page Replacement algorithm | Operating System' },
                { url: 'https://www.youtube.com/embed/pR1uhp--COc', title: "L-5.23: Belady's Anomaly in FIFO page Replacement with example | Operating System" },
                { url: 'https://www.youtube.com/embed/q2BpMvPhhrY', title: 'L-5.24: Optimal Page Replacement algorithm | Operating System' },
                { url: 'https://www.youtube.com/embed/dYIoWkCvd6A', title: 'L-5.25: Least Recently Used  Page Replacement Algorithm | Operating System' },
                { url: 'https://www.youtube.com/embed/H3BU_Do_l-Q', title: 'L-5.26: Most recently used page replacement algorithm | Operating System' },
                { url: 'https://www.youtube.com/embed/sveZw_GG_cs', title: 'L-6.1: Hard Disk Architecture in Operating System in Hindi' },
                { url: 'https://www.youtube.com/embed/udZi6uiR8bM', title: 'L-6.2: Disk Access Time with Example | Seek Time, Rotational Time and Transfer Time' },
                { url: 'https://www.youtube.com/embed/9uoa_p8q47Y', title: 'L-6.3: Disk Scheduling Algorithm | Operating System' },
                { url: 'https://www.youtube.com/embed/yP89YlEGCqA', title: 'L-6.4: FCFS in Disk scheduling with Example | Operating System' },
                { url: 'https://www.youtube.com/embed/P_dA8VGJjA8', title: 'L-6.5: SSTF in Disk scheduling with Example | Operating System' },
                { url: 'https://www.youtube.com/embed/xouo556RGiE', title: 'L-6.6: SCAN Algorithm in Disk scheduling with Example | Operating System' },
                { url: 'https://www.youtube.com/embed/Q2qcqX_hvR0', title: 'L-6.7: LOOK Algorithm in Disk scheduling with Example | Operating System' },
                { url: 'https://www.youtube.com/embed/vLqZ6ZMBkX8', title: 'L-6.8: C-SCAN Algorithm in Disk scheduling with Example | Operating System' },
                { url: 'https://www.youtube.com/embed/gwCgG5ORXW8', title: 'L-6.9: C-LOOK Algorithm in Disk scheduling with Example | Operating System' },
                { url: 'https://www.youtube.com/embed/AF3FoARvtcc', title: 'L-6.10: Important Questions on Operating System | Must Watch | NTA NET June 2021' },
                { url: 'https://www.youtube.com/embed/0LtuQhNFFe0', title: 'L-7.1: File System in Operating System | Windows, Linux, Unix, Android etc.' },
                { url: 'https://www.youtube.com/embed/q1wGGZbOr4s', title: 'L-7.2: File Attributes & Operations in Operating System' },
                { url: 'https://www.youtube.com/embed/J6wVO4pvUCw', title: 'L-7.3: Allocation Methods in operating system in hindi | Contiguous vs NonContiguous' },
                { url: 'https://www.youtube.com/embed/XHx-ms5Ldi4', title: 'L-7.4: Contiguous Allocation in Operating system | Advantages & Disadvantages' },
                { url: 'https://www.youtube.com/embed/irGdM3iIS54', title: 'L-7.5: Linked List allocation in file allocation with example | Operating system' },
                { url: 'https://www.youtube.com/embed/S6lLRz7SQUw', title: 'L-7.6: Indexed File Allocation in Operating System' },
                { url: 'https://www.youtube.com/embed/BJ13GsC0_os', title: 'L-7.7: Unix Inode Structure with Numerical Example | OS' },
                { url: 'https://www.youtube.com/embed/DKb7KhfoZmU', title: 'Lec-8: Protection & Security in Operating system | Full OS playlist' },
                { url: 'https://www.youtube.com/embed/10tZ7JBiN0w', title: 'TLBs Toughest Question asked in GATE exam | Operating System' },
                { url: 'https://www.youtube.com/embed/K1GFwYzCQlw', title: 'Top 15 OS Interview Questions | Operating System Interview | Placement Strategy' },
                { url: 'https://www.youtube.com/embed/j7VU5A8ajSA', title: 'Linker & Loader with example' }
            ]
        }, {
            name: 'Object Oriented Programming',
            pdfUrl: null,
            videos: [
                { url: 'https://www.youtube.com/embed/AEo4KgwKYoU', title: 'Java Basic OOP Concepts | Features of OOPs in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/L677QCBCuWk', title: 'Class and Object in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/Y1lP07CFP0Y', title: 'Constructors in Java | what is constructor? with syntax and example' },
                { url: 'https://www.youtube.com/embed/RcHkG_1XDps', title: 'Default Constructor in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/GEnp3oJ7uSw', title: 'Parameterized Constructor in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/CBfbfQ5Pbyg', title: 'Copy Constructor in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/2TXdzKXIYww', title: 'Private Constructor in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/-jfoUjCylrg', title: 'Constructor Overloading in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/MuTmNsGKGDE', title: 'static block in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/oCtNZtP-6zk', title: 'instance block in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/f7XJykrGQDo', title: 'instance block Vs static block in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/sQavCfVF60A', title: 'Inheritance in Java (hindi) | What is Inheritance? full Explanation' },
                { url: 'https://www.youtube.com/embed/hdym0XxSxPA', title: 'Simple Inheritance in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/SrZbKH9zMZM', title: 'Multilevel Inheritance in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/52VjG4qQOYQ', title: "Why Java Doesn't Support Multiple Inheritance | Learn Coding" },
                { url: 'https://www.youtube.com/embed/-rxmnlI4oKo', title: 'Hierarchical Inheritance in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/VIaTJFCXE1Q', title: 'Super Keyword in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/zQv8rD_w5HI', title: 'this keyword in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/KcdgiEbnglY', title: 'Polymorphism in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/V7SB1JFekgc', title: 'Method Overloading in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/SyKDWL5ri8M', title: 'Method Overriding in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/3JmMK-HvYJU', title: 'Encapsulation in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/QRCWc07_PDE', title: 'Abstraction in Java (Hindi) | Learn Coding' },
                { url: 'https://www.youtube.com/embed/Cd-qf7XOO88', title: 'Abstract Class in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/FKJVe0xG_Ik', title: 'abstract class program in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/dCATHDwcOSE', title: 'Abstract Method in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/kHBji-fom6k', title: 'Interface in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/7w9COsroiyQ', title: 'Why interface variables are public static and final in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/nESVub5Pn78', title: 'interface methods in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/sSdrgWkGUzU', title: 'multiple inheritance using interface in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/_FrzZO2KElc', title: 'extending interfaces in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/YpHDkdkKQgE', title: 'Interface JDK 1.8 in Java | default method in interface(Java)' },
                { url: 'https://www.youtube.com/embed/-uZMNzdO2gU', title: 'Interface JDK 1.8 in Java | static method in interface(Java)' },
                { url: 'https://www.youtube.com/embed/fYXtsuSogqc', title: 'Interface JDK 1.9 in Java | private method in interface(Java)' },
                { url: 'https://www.youtube.com/embed/DVE6wfYfED4', title: '@override annotation in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/BH3bP6ZxnCM', title: 'covariant return type in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/3QZcjF8VGJY', title: 'var arg method in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/bxcZ7cXbDI0', title: 'Exception Handling in Java | ArithmeticException' },
                { url: 'https://www.youtube.com/embed/kgYu93j0EpQ', title: 'Exception Hierarchy in Java | NullPointerException' },
                { url: 'https://www.youtube.com/embed/aAkatKJkjYs', title: 'try catch block in java | NumberFormatException' },
                { url: 'https://www.youtube.com/embed/9PmaIrnDOhI', title: 'try catch finally block in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/PmbnVy6p3mE', title: 'Difference between abstract class and interface in java | Interface Vs Abstract Class' },
                { url: 'https://www.youtube.com/embed/BjnVmS1gl9I', title: 'multiple try catch block in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/vCJg9oD0fHQ', title: 'multiple catch block in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/xjdY3BgokX4', title: 'nested try block in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/g_sBqtw1yh8', title: 'nested catch block in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/nY37l7NTiII', title: 'Difference Between Checked and Unchecked Exception | Learn Coding' },
                { url: 'https://www.youtube.com/embed/4k4zrw_Ynzw', title: 'try-catch-finally inside finally block in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/5O8Wca2eQMg', title: 'finalize method in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/9B0Miy4_o8o', title: 'Difference between final, finally and finalize | final Vs finally Vs finalize' },
                { url: 'https://www.youtube.com/embed/1YCPyfLIo2o', title: 'throw keyword in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/6qXN7qqvFHY', title: 'throws keyword in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/9KwbXWQQfiE', title: 'Difference between throw and throws in Java | Throw Keyword vs Throws Keyword' },
                { url: 'https://www.youtube.com/embed/90jQGPZd4KU', title: 'throw and throws program in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/fdQ0TtUbR5E', title: 'try-catch Vs throws in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/EzRFgv6YAus', title: 'user defined exception in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/rv3EMnuHKo8', title: 'Exception Propagation in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/VJgCjLuU4e8', title: 'File Handling in Java | Java program to create a File' },
                { url: 'https://www.youtube.com/embed/iAD3Tk1Y4f8', title: 'java program to display the file information | Learn Coding' },
                { url: 'https://www.youtube.com/embed/THeU1rT4NdA', title: 'java program to write into a file | Learn Coding' },
                { url: 'https://www.youtube.com/embed/md-XA2Jbfsg', title: 'java program to read a text from file | Learn Coding' },
                { url: 'https://www.youtube.com/embed/HiU9zIv2nNc', title: 'java program to rename a file | Learn Coding' },
                { url: 'https://www.youtube.com/embed/Z2CaeP4T9O4', title: 'java program to copy content from one file to another file | Learn Coding' },
                { url: 'https://www.youtube.com/embed/rcUvom0yj4g', title: 'Packages in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/W4JyXFNMo2A', title: 'Built in Package in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/xuu52sK66K4', title: 'User-defined Package in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/_M7pUHfpaxk', title: 'Difference Between Exception and Error | Learn Coding' },
                { url: 'https://www.youtube.com/embed/FWaz24t-qfU', title: 'Multithreading in Java (hindi) | Multitasking vs Multithreading' },
                { url: 'https://www.youtube.com/embed/jmZfuI3lDK0', title: 'Introduction to Multithreading in Java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/wqJocu5yPY0', title: 'Multithreading- by extending Thread class in java' },
                { url: 'https://www.youtube.com/embed/QW1cFRXR9u8', title: 'Multithreading- by implementing Runnable interface in java' },
                { url: 'https://www.youtube.com/embed/MQhDw0nbV7k', title: 'thread scheduler in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/UTUyJFvXeK4', title: 'thread life cycle in java | Learn Coding' },
                { url: 'https://www.youtube.com/embed/elEq4VzYRwM', title: 'sleep() method in java multithreading | Learn Coding' },
                { url: 'https://www.youtube.com/embed/YcTHsIm97lU', title: 'join() method in java multithreading | Learn Coding' },
                { url: 'https://www.youtube.com/embed/LkaL62duXXI', title: 'suspend() and resume() method in java multithreading | Learn Coding' },
                { url: 'https://www.youtube.com/embed/4yE8sWfSEvM', title: 'yield() method in java multithreading | Learn Coding' },
                { url: 'https://www.youtube.com/embed/nCHG0TY4bqQ', title: 'stop() method in java multithreading | Learn Coding' },
                { url: 'https://www.youtube.com/embed/gprMt8viOEM', title: 'isAlive() method in java multithreading | Learn Coding' },
                { url: 'https://www.youtube.com/embed/7ah4EFafo2Q', title: 'interrupt() method in java multithreading | Learn Coding' },
                { url: 'https://www.youtube.com/embed/X2y-xii5XYM', title: 'setPriority() and getPriority() method in java multithreading | Learn Coding' },
                { url: 'https://www.youtube.com/embed/NVMlz9rZ6cE', title: 'multithreading problems and solutions in java | synchronization in java' },
                { url: 'https://www.youtube.com/embed/Qf1DuRMPbOA', title: 'Synchronization in Java Multithreading | Learn Coding' },
                { url: 'https://www.youtube.com/embed/i_MLifRTwzY', title: 'synchronized method in java multithreading | Learn Coding' },
                { url: 'https://www.youtube.com/embed/W1J2nTsHghQ', title: 'synchronized block in java multithreading | Learn Coding' },
                { url: 'https://www.youtube.com/embed/bXuplmZBsTs', title: 'static synchronization in java multithreading | fix synchronized problems in java' },
                { url: 'https://www.youtube.com/embed/W1kLAVyx4RQ', title: 'Difference between sleep() and join() in Java Multithreading | Learn Coding' }
            ]
        }, { name: 'Introduction to Machine Learning', pdfUrl: null }, { name: 'Introduction to Industrial Management', pdfUrl: null }, {
            name: 'Pattern Recognition',
            pdfUrl: null,
            videos: [
                { url: 'https://www.youtube.com/embed/irRCDQQtTh8', title: 'Hidden Markov Model | Part 1' },
                { url: 'https://www.youtube.com/embed/32_ZnwRVlcQ', title: 'Hidden Markov Model | Numerical Example | Part 2' },
                { url: 'https://www.youtube.com/embed/P6YqqCEYejk', title: 'Dimensionality reduction Methods in Hindi | Machine Learning Tutorials' },
                { url: 'https://www.youtube.com/embed/YWgcKSa_2ag', title: 'K mean clustering algorithm with solve example' },
                { url: 'https://www.youtube.com/embed/5pZ-_MSM0rU', title: 'Support Vector Machine in Hindi | Machine learning tutorials' },
                { url: 'https://www.youtube.com/embed/wvz_aJA_mfs', title: 'Linear Discriminant Analysis | LDA | Fisher Discriminant Analysis | FDA Explained by Mahesh Huddar' },
                { url: 'https://www.youtube.com/embed/txgqfG4rfos', title: 'LDA Solved Example | Linear Discriminant Analysis | Fisher Discriminant Analysis by Mahesh Huddar' },
                { url: 'https://www.youtube.com/embed/ZtS6sQUAh0c', title: '1 Principal Component Analysis | PCA | Dimensionality Reduction in Machine Learning by Mahesh Huddar' },
                { url: 'https://www.youtube.com/embed/CJjSPCslxqQ', title: 'K-Nearest Neighbor Classification ll KNN Classification Explained with Solved Example in Hindi' },
                { url: 'https://www.youtube.com/embed/KKSCmPUyczU', title: '12. Perceptron Learning Rule to classify given example Solve example Soft computing by Mahesh Huddar' },
                { url: 'https://www.youtube.com/embed/aIUdUJyFCzw', title: 'Lecture 2.6 | Support Vector Machine (SVM) | Complete Explanation, Types, Kernels, Hyperplane #mlt' },
                { url: 'https://www.youtube.com/embed/E_zuR5DKri8', title: 'Lecture 3.1 | Decision Tree Learning | Inductive Bias, Entropy, Gini Impurity, Information Gain #mlt' },
                { url: 'https://www.youtube.com/embed/-B8JBFhpQTY', title: 'Lec 15: Parzen Window and  K nearest neighbor algorithm' },
                { url: 'https://www.youtube.com/embed/7enWesSofhg', title: 'Hierarchical Clustering : Agglomerative Clustering and Divisive Clustering Explained in Hindi' },
                { url: 'https://www.youtube.com/embed/qy3WKmSXM64', title: 'Expectation-Maximization | EM | Algorithm Steps Uses Advantages and Disadvantages by Mahesh Huddar' },
                { url: 'https://www.youtube.com/embed/C7jhwN6H9LU', title: 'What are Gaussian Mixture Models? | Soft clustering | Unsupervised Machine Learning | Data Science' }
            ]
        }]
    },
    {
        id: 6, name: 'SEM 6', subjects: [
            {
                name: 'Machine learning application',
                pdfUrl: 'https://drive.google.com/file/d/1IpgxQnt44cC9SEeKXcxIlW6PZENjQLaj/preview',
                videos: [
                    { url: 'https://www.youtube.com/embed/Y4qO9unerGs', title: 'Introduction To Machine Learning ll Machine Learning Course Explained With RealLife Examples (Hindi)' },
                    { url: 'https://www.youtube.com/embed/YHcAQKrh3E4', title: 'Classic Machine And Adaptive Machine ll Machine Learning Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/1f61P_TQvbk', title: 'Basics Of Training And Testing Phase ll Machine Learning Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/ICCA3-7a5bw', title: 'Overfitting and Underfitting Explained with Examples in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/vZDDmULsCUU', title: 'Feature Selection Techniques Explained with Examples in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/6_YvpI-oDIs', title: 'MultiClass Classification Approaches ll One Vs All and One Vs One Classification Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/83x5X66uWK0', title: 'Basics Of Principal Component Analysis Part-1 Explained in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/o0NNUeWNnL4', title: 'Principal Component Analysis(PCA) Part-2 Explained with Solved Example in Hindi l Machine Learning' },
                    { url: 'https://www.youtube.com/embed/_ZkFfrCfIws', title: 'Principal Component Analysis Part-3 Explained with Solved Example in Hindi l Machine Learning' },
                    { url: 'https://www.youtube.com/embed/XjjXpRTeStA', title: 'Principal Component Analysis Part-4 Explained with Solved Example in Hindi | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/nOYW31rrkig', title: 'Regression Analysis l Dependent And Independent Variables (HINDI)' },
                    { url: 'https://www.youtube.com/embed/HYE9ruNDESA', title: 'Linear Regression And Logistic Regression Explained in HINDI' },
                    { url: 'https://www.youtube.com/embed/AyP85ocS-8Y', title: 'Confusion Matrix ll Accuracy,Error Rate,Precision,Recall Explained with Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/SMaa3pnQmbg', title: 'Curse Of Dimensionality Explained with Examples in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/9agiwBvCpHA', title: 'Managing Missing Features Explained with Examples in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/LWDhSGQHt2o', title: 'Managing Categorical Data Explained with Examples in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/lzGKRSvs5HM', title: 'Linear Regression Explained in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/VImxF-9jk1E', title: 'Logistic Regression Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/Y90NTNG_yJg', title: 'Polynomial Regression Explained in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/Yj7sIK0VMg0', title: 'Ridge Regression Explained in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/K8iKkzUDw5I', title: 'Lasso Regression Explained in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/MqWv4DADJn0', title: 'Elastic Net Regression Explained in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/ADaxql883-M', title: 'Conditional Probability Explained with Solved Example and Sample Space in Hindi' },
                    { url: 'https://www.youtube.com/embed/Fv_LGQKgWi0', title: 'Bayes Theorem Explained with Solved Example in Hindi ll Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/mzPHmNm_NrM', title: 'Naive Bayes Classifier ll Data Mining And Warehousing Explained with Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/QZ8ieXZVjuE', title: 'Back Propagation Algorithm /Back Propagation Of Error (Part-1)Explained With Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/GiyJytfl1Fo', title: 'Back Propagation Algorithm (Part-2) Explained with Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/FGG7u04s7q4', title: 'Back Propagation Algorithm (Part-3) Explained With Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/eRmW4zznuWQ', title: 'Back Propagation Algorithm (Part-4) Explained with Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/ZxbF0qDe-pw', title: 'Naive Bayes Variants : Bernoulli Naive Bayes l Bernoulli Distribution Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/8vv9julkQEA', title: 'Naive Bayes Variants : Multinomial Naive Bayes l Multinomial Distribution Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/ZDzO0AXkP44', title: 'Naive Bayes Variants : Gaussian Naive Bayes Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/xLkk6MUrvrw', title: 'Support Vector Machine (SVM) Part-1 ll Machine Learning Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/0MJTaPoHv-g', title: 'Support Vector Machine (SVM) Part-2 ll Machine Learning Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/owsAQ_fiwIw', title: 'Non-Linear Support Vector Machine (SVM) And Kernel Function ll Machine Learning Course in Hindi' },
                    { url: 'https://www.youtube.com/embed/RVuy1ezN_qA', title: 'Decision Tree Algorithm Part-1 Explained With Example ll DMW ll ML Easiest Explanation Ever in Hindi' },
                    { url: 'https://www.youtube.com/embed/ffZ0ShPi-wg', title: 'Decision Tree Algorithm Part-2 ll Constructing of Decision Tree ll ML ll DMW Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/LNrBcDfUhq0', title: 'Ensemble Learning l Machine Learning Course Easiest Explanation Ever in Hindi' },
                    { url: 'https://www.youtube.com/embed/kW4XSvuBtDw', title: 'Ensemble Method : Bagging (Bootstrap Aggregation) l Machine Learning Course in Hindi' },
                    { url: 'https://www.youtube.com/embed/CV9PE3iTjPI', title: 'Ensemble Method : Boosting ll Machine Learning Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/06aqa-W5YU4', title: 'Voting Classifier : Hard Voting and Soft Voting Explained with Examples in Hindi ll Machine Learning' },
                    { url: 'https://www.youtube.com/embed/WkFtIqWmX9o', title: 'Random Forest Step-Wise Explanation ll Machine Learning Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/ZkyQ4rNIFvE', title: 'DBSCAN (Density Based Spatial Clustering Of Applications with Noise) ll Machine Learning (Hindi)' },
                    { url: 'https://www.youtube.com/embed/CLKW6uWJtTc', title: 'K means Clustering Algorithm Explained With an Example Easiest And Quickest Way Ever In Hindi' },
                    { url: 'https://www.youtube.com/embed/7enWesSofhg', title: 'Hierarchical Clustering : Agglomerative Clustering and Divisive Clustering Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/EFhcDnw7RGY', title: 'Agglomerative Clustering (Single Linkage) Part-1 Explained with Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/G_Ob1k28ZJo', title: 'Agglomerative Clustering (Single Linkage) Part-2 Explained with Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/JeY9P-Vw9hg', title: 'Agglomerative Clustering (Complete Linkage) Explained with Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/jhFFOmvPne4', title: 'Recommendation System : Content Based Recommendation and Collaborative Filtering Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/vgwyzNkuiN8', title: 'Data in Machine Learning Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/XxYe57_guBM', title: 'How Much Data Do I Need in Machine learning Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/L8h2CHh5KJ4', title: 'Bias and Variance Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/viV_53s97Nw', title: 'Bias-Variance Trade-Off Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/YwlBCZVdpmI', title: 'Linear Regression Solved Numerical Part-1 Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/vipb11VsOpM', title: 'Linear Regression Solved Numerical Part-2 Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/KdeoNqHF3G0', title: 'Recurrent Neural Network (RNN) Part-1 Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/tn6FUh408q0', title: 'Recurrent Neural Network (RNN) Part-2 Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/wdSnTRt8VgY', title: 'Loading Data Using Pandas Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/9OTCG6ntcHw', title: 'Understanding Data Using Statistics Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/Mlk5opWJ27k', title: 'Visualization of Data Using Matplotlib Part-1 Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/wyuYQI650nc', title: 'Visualization of Data Using Matplotlib Part-2 Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/V9DW7F4Yjq4', title: 'Data Preprocessing Techniques : Normalization Explained with Python in Hindi l Machine Learning' },
                    { url: 'https://www.youtube.com/embed/-ZYAff8Tl64', title: 'Data Preprocessing Techniques : Standardization Explained with Python in Hindi l Machine Learning' },
                    { url: 'https://www.youtube.com/embed/m4RbSBJX__E', title: 'Data Preprocessing Techniques : Binarization Explained with Python in Hindi l Machine Learning' },
                    { url: 'https://www.youtube.com/embed/bTzocAdTlj4', title: 'Training and Testing data Explained in Hindi with Python in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/xoBFaawvYss', title: 'Linear Regression Single Variable Explained with Python in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/iI86e7ggIVk', title: 'Linear Regression Multiple Variables Explained with Python in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/x74JPEneGA8', title: 'Logistic Regression Explained with Python in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/yaYxtm62MU4', title: 'K Means Clustering Implementation with Python Part-1 Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/Q8ep6Uz3AOY', title: 'K Means Clustering Implementation with Python Part-2 Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/GaHX3BTdih4', title: 'Learn Machine Learning From Scratch' },
                    { url: 'https://www.youtube.com/embed/StL5tO8zayw', title: 'Machine Learning (Continuation)' },
                    { url: 'https://www.youtube.com/embed/lcS0jiNoj6o', title: 'Time Series Kya hota hai l Machine Learning' },
                    { url: 'https://www.youtube.com/embed/PB0qtNNeNIM', title: 'What is Statistics and its Types Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/sc0OCzvKCwA', title: 'Mean, Median and Mode Explained with Example in Hindi | Statistics Series' },
                    { url: 'https://www.youtube.com/embed/K-A2aZ5XbfI', title: 'What is Feature Engineering Explained in Hindi with Examples | Machine Learning' },
                    { url: 'https://www.youtube.com/embed/GLN1ntfpPm0', title: 'Data Science Life Cycle Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/gsC6kR0hovc', title: 'What is Sampling Explained in Hindi | Data Science' },
                    { url: 'https://www.youtube.com/embed/y5M2hD6nzeE', title: 'Sampling Techniques : Random, Systematic and Stratified Explained in Hindi | Data Science' },
                    { url: 'https://www.youtube.com/embed/57-WL12pN94', title: 'Point Estimate and Interval Estimate Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/0Kmc--WA-Do', title: 'Confidence Interval Explained in Hindi with a Solved Example' },
                    { url: 'https://www.youtube.com/embed/d_BlZEZ2h08', title: 'Margin of Error (MOE) Explained in Hindi with Solved Example' },
                    { url: 'https://www.youtube.com/embed/kSfB9UDBzSk', title: 'Mean Squared Error (MSE) Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/MDNuFbvc6Vo', title: 'R Squared Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/zgy9QlhiCxw', title: 'R Squared Numerical Example Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/Y1E09DPaCrs', title: 'Random State Explained in Hindi | Machine Learning' },
                    { url: 'https://www.youtube.com/embed/vACpiXKjOUI', title: 'Flattening Explained in Hindi l Neural Network' },
                    { url: 'https://www.youtube.com/embed/ivFJZPYl2L0', title: 'Elbow method Explained with Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/n5pD4CglwPk', title: 'Precision and Recall Explained in Hindi l Machine Learning' },
                    { url: 'https://www.youtube.com/embed/yvIuKK-HFxo', title: 'ROC Curve Part-1 Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/7qzZYw0AjHE', title: 'AUC (Area Under the Curve) Explained in Hindi l ROC AUC l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/01GlhWoZ-Oc', title: 'F1 Score Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/izTprywtmQg', title: 'Accuracy Vs F1 Score Explained with Example in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/TRIEE7oB3ws', title: 'Specificity and Sensitivity Explained with Example in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/Ep0HuvMxnAA', title: 'Univariate, Bivariate and Multivariate Analysis Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/tyoTXLdTpC4', title: 'Hypothesis Testing Explained with Solved Numerical in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/L2tSsLLggQk', title: 'Hypothesis Testing Solved Numerical 2 l Z test l Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/XvzXVxggQGs', title: 'One Tailed Test Vs Two Tailed Test Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/HGcMRc5PX5I', title: 'Hypothesis testing T test l Left tailed test explained with example (Hindi) Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/dvZ65nyUAd0', title: 'Hypothesis Testing T test l Right Tailed Test Explained with Solved Numerical in Hindi' },
                    { url: 'https://www.youtube.com/embed/4rs0jJCiyf0', title: 'T test (Two Tailed test) Explained with Example (Hindi) l Hypothesis Testing l Machine Learning' },
                    { url: 'https://www.youtube.com/embed/gF2ScNjx-H8', title: 'Accuracy_score and Score Explained in Hindi l Machine Learning' },
                    { url: 'https://www.youtube.com/embed/XTyEpR0oRuQ', title: 'Leave P Out and Leave One Out Cross Validation Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/qKHKWnjQlFQ', title: 'K-medoids Clustering Algorithm Explained with Solved Numerical in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/fTn_1wczIyw', title: 'Covariance Explained with Solved Example in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/ahSZYsRF_ZA', title: 'Learning Rate Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/vD9x3of3Gyo', title: 'Chi-Square Test Explained with Solved Numerical in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/T4goNwmkUuo', title: 'One Hot Encoding Vs Label Encoding Explained with Example in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/a7PGatJeGE4', title: 'Outliers Explained in Hindi l Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/XifOXgdl7AI', title: 'Mean Absolute Error(MAR) l Mean Squared Error(MSE) l Root Mean Squared Error (RMSE) in Hindi' },
                    { url: 'https://www.youtube.com/embed/Jo4AJcODLv4', title: 'What is Skewness Explained in Hindi l Machine Learning Course l Statistics' },
                    { url: 'https://www.youtube.com/embed/RiLIkrM_GSE', title: 'What is Kurtosis Explained in Hindi | Machine Learning Course | Statistics' },
                    { url: 'https://www.youtube.com/embed/ZNDXShnZCyk', title: 'Ordinal Encoding Explained with Examples in Hindi | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/mseLP3AxCRg', title: 'Interquartile Range (IQR) and Outliers Explained in Hindi l Machine Learning Course l Statistics' },
                    { url: 'https://www.youtube.com/embed/kvTZ6eHE9og', title: 'Single Linkage Clustering Explained with Solved Numerical in Hindi | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/sewseyn1fQc', title: 'Complete Linkage Clustering Explained with Solved Numerical in Hindi | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/CJjSPCslxqQ', title: 'K-Nearest Neighbor Classification ll KNN Classification Explained with Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/gfHmi5_y9tg', title: 'K-Nearest Neighbor Regression | KNN Regression Intuition Explained (Hindi) | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/YRnDkE8xhZM', title: 'K-Nearest Neighbor Regression | KNN Regression Explained with Solved Numerical in Hindi' },
                    { url: 'https://www.youtube.com/embed/rbi1ukfBK6E', title: 'How to find the value of K in KNN Algorithm | Explained in Hindi | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/Ett1tyq1YYk', title: 'Confusion Matrix for Multi-Class Classification Explained in Hindi | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/P94OpHB-35w', title: 'Kmeans++ Clustering Explained in Hindi | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/PBPsvUpAggo', title: 'Sum of Squares | SST, SSR, SSE Explained in Hindi | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/C31LyY__kr0', title: 'Logistic Regression Explained with Detailed Solved Numerical in Hindi | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/T8gyQxsBTj4', title: 'Multiple Dependent Variables Explained with Detailed Solved Numerical in Hindi | Machine Learning' },
                    { url: 'https://www.youtube.com/embed/F96-Zky2LsY', title: 'Multiple Linear Regression Explained with Solved Numerical in Hindi | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/sbSiAW2Tujg', title: 'Linear Regression using Least Squares Method Explained with Solved Numerical(Hindi) Machine Learning' },
                    { url: 'https://www.youtube.com/embed/9sbYn15Y7MI', title: 'Naive Bayes Classifier Algorithm Explained with Solved Numerical in Hindi | Machine Learning Course' },
                    { url: 'https://www.youtube.com/embed/XdDNtNkLbhY', title: 'Feature Scaling in Machine Learning Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/yk0E-QsdzB4', title: 'Model Complexity Vs Error Explained in Hindi | Overfitting & Underfitting' },
                    { url: 'https://www.youtube.com/embed/Qd8bFPWKKOo', title: 'Fine Tuning Vs RAG (Retrieval Augmented Generation) | When to Use What Explained in Hindi' }
                ]
            },
            {
                name: 'Deep learning',
                pdfUrl: null,
                videos: [
                    { url: 'https://www.youtube.com/embed/aO8TXO0rLbU', title: 'Complete DL Deep Learning in One Shot 5 Hours | Semester Exam | Hindi' },
                    { url: 'https://www.youtube.com/embed/Z27llwBA0Uw', title: 'Artificial Intelligence Vs Machine Learning Vs Deep Learning l AI vs ML vs DL l Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/R1oxezUcYZI', title: 'Introduction to Deep Learning Explained in Hindi l Deep Learning Course' },
                    { url: 'https://www.youtube.com/embed/8eaORgKmmh4', title: 'Introduction To Artificial Neural Network Explained In Hindi' },
                    { url: 'https://www.youtube.com/embed/K3c2QytXqwU', title: 'Activation Function Part-1l Linear,Heviside Step,Sigmoid Functions Explained In Hindi' },
                    { url: 'https://www.youtube.com/embed/svZBH0_qSt0', title: 'Feed Forward Network In Artificial Neural Network Explained In Hindi' },
                    { url: 'https://www.youtube.com/embed/krAQIFzSIFQ', title: 'Feedback Network In Artificial Neural Network Explained In Hindi' },
                    { url: 'https://www.youtube.com/embed/QZ8ieXZVjuE', title: 'Back Propagation Algorithm /Back Propagation Of Error (Part-1)Explained With Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/GiyJytfl1Fo', title: 'Back Propagation Algorithm (Part-2) Explained with Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/FGG7u04s7q4', title: 'Back Propagation Algorithm (Part-3) Explained With Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/eRmW4zznuWQ', title: 'Back Propagation Algorithm (Part-4) Explained with Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/lJ4_tvwIVg8', title: 'Activation Function Part-2 l Tanh and ReLU Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/KdeoNqHF3G0', title: 'Recurrent Neural Network (RNN) Part-1 Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/tn6FUh408q0', title: 'Recurrent Neural Network (RNN) Part-2 Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/Ug5e2WDxmns', title: 'The First Artificial Neuron l Deep Learning l AI in Hindi' },
                    { url: 'https://www.youtube.com/embed/GLN1ntfpPm0', title: 'Data Science Life Cycle Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/gsC6kR0hovc', title: 'What is Sampling Explained in Hindi | Data Science' },
                    { url: 'https://www.youtube.com/embed/y5M2hD6nzeE', title: 'Sampling Techniques : Random, Systematic and Stratified Explained in Hindi | Data Science' },
                    { url: 'https://www.youtube.com/embed/57-WL12pN94', title: 'Point Estimate and Interval Estimate Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/0Kmc--WA-Do', title: 'Confidence Interval Explained in Hindi with a Solved Example' },
                    { url: 'https://www.youtube.com/embed/d_BlZEZ2h08', title: 'Margin of Error (MOE) Explained in Hindi with Solved Example' },
                    { url: 'https://www.youtube.com/embed/kSfB9UDBzSk', title: 'Mean Squared Error (MSE) Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/MDNuFbvc6Vo', title: 'R Squared Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/zgy9QlhiCxw', title: 'R Squared Numerical Example Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/Y1E09DPaCrs', title: 'Random State Explained in Hindi | Machine Learning' },
                    { url: 'https://www.youtube.com/embed/vACpiXKjOUI', title: 'Flattening Explained in Hindi l Neural Network' },
                    { url: 'https://www.youtube.com/embed/X_UUl4HrRFk', title: 'Generative Adversarial Network (GAN) Explained in Hindi l Deep Learning' },
                    { url: 'https://www.youtube.com/embed/Qd8bFPWKKOo', title: 'Fine Tuning Vs RAG (Retrieval Augmented Generation) | When to Use What Explained in Hindi' }
                ]
            },
            {
                name: 'Soft computing',
                pdfUrl: null,
                videos: [
                    { url: 'https://www.youtube.com/embed/8LdZMqcFEHs', title: 'Basics Of Computing ll Soft Computing ll Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/WZh1rGQUFOw', title: 'Hard Computing ll Soft Computing Course ll Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/sMkgF2PzFY0', title: 'Basics Of Soft Computing ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/GjKTJ9E-7RM', title: 'Soft Computing Tools / Paradigm : Fuzzy Logic, Neural Network, Evolutionary Computing Explained' },
                    { url: 'https://www.youtube.com/embed/H7_hTwDbsV0', title: 'Hybrid Computing ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/OBFZPivcdqg', title: 'Hard Computing Vs Soft Computing ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/scIoh30WzIg', title: 'Basics Of Fuzzy Logic ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/p4V8qCd52sg', title: 'Crisp Logic Vs Fuzzy Logic ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/B_IYYUDj6mw', title: 'Crisp Set ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/LZQzgql91AY', title: 'Fuzzy Set And Membership Function ll Soft Computing Course Explained in Hindi with Examples' },
                    { url: 'https://www.youtube.com/embed/kXVODwRNK94', title: 'Features Of Membership Function ll Soft Computing Course Explained in Hindi With Examples' },
                    { url: 'https://www.youtube.com/embed/1VuQgIZ5d_E', title: 'Discrete And Continuous Membership Function ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/sTKNYPhRpR0', title: 'Fuzzy Set Operation : Union And Intersection ll Soft Computing Course Explained with Example (Hindi)' },
                    { url: 'https://www.youtube.com/embed/2UdIYpTjl-o', title: 'Fuzzy Set Operation : Complement ll Soft Computing Course Explained with Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/_cFYIFl8cVo', title: 'Fuzzy Set Operations : Vector Product,Scalar Product, Power And Equality Explained with Examples' },
                    { url: 'https://www.youtube.com/embed/ww5CS8mMj70', title: 'Fuzzy Set Operations : Sum,Difference,Disjunctive Sum Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/dk2lyZhH4nc', title: 'Fuzzy Set Operation : Cartesian Product Explained with Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/yAG_To4DhDs', title: 'Fuzzy Set Properties ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/IYHh2POXX6o', title: 'Crisp Relation ll Soft Computing Course Explained with Examples in Hindi' },
                    { url: 'https://www.youtube.com/embed/RoYWomLc1QU', title: 'Operation On Crisp Relation : Union,Intersection,Complement Explained with Examples in Hindi' },
                    { url: 'https://www.youtube.com/embed/dTdCptDpCO0', title: "Fuzzy Relation And It's Operations : Union,Intersection,Complement Explained in Hindi" },
                    { url: 'https://www.youtube.com/embed/yPZo40Nker4', title: 'Fuzzy IF-THEN Rule / Fuzzy Implication ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/rLqI11p-Ci0', title: 'Fuzzy IF-THEN Rule Explained with Example in Hindi ll Soft Computing Course' },
                    { url: 'https://www.youtube.com/embed/_po4FxxE9c8', title: 'Fuzzification and Defuzzification ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/ObwUk2pMjCU', title: 'Lambda-Cut Method ll Defuzzification Methodsll Soft Computing Course Explained with Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/sZ20eLTSUw4', title: 'Lambda-Cut Method On Fuzzy Relation ll Defuzzification Technique ll Soft Computing Course in Hindi' },
                    { url: 'https://www.youtube.com/embed/b4Yzwmes3mE', title: 'Maxima Methods ll Defuzzification Technique ll Soft Computing Course Explained With Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/BBBni--3yIM', title: 'Weighted Average Method ll Defuzzification Technique  Explained with Solved Example In Hindi' },
                    { url: 'https://www.youtube.com/embed/SCzCDK7UmJI', title: 'Centroid Methods : Center Of Sum (COS) ll Defuzzification Technique Explained with Solved Example' },
                    { url: 'https://www.youtube.com/embed/im8Tp68EadY', title: 'Centroid Methods : Center Of Gravity Method ll Defuzzification Technique Explained with Examples' },
                    { url: 'https://www.youtube.com/embed/wcw6raoHBRI', title: 'Truth Value and Tables in Fuzzy Logic ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/UpOWN5doZbA', title: 'Fuzzy Proposition and Crisp Proposition ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/z7L4aoa5gI8', title: 'Decomposition Of Rules ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/bviNOlLvM9g', title: 'Aggregation Of Fuzzy Rules ll Soft Computing Course Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/Q530u_g2CWE', title: 'Introduction To Genetic Algorithm Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/nas28_u-dJw', title: 'Genetic Algorithm Explained With Flowchart in Hindi' },
                    { url: 'https://www.youtube.com/embed/jLhFWNA029Y', title: 'Simple Genetic Algorithm (SGA)  Explained With Flowchart in Hindi' },
                    { url: 'https://www.youtube.com/embed/ew0kqWuNpMo', title: 'Genetic Algorithm Vs Traditional Algorithm Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/lQz9oVot6fE', title: 'Convergence Criteria / Termination Condition in Genetic Algorithm Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/2cPwk4fBAUA', title: 'Encoding Technique : Binary Encoding in Genetic Algorithm Explained with Examples in Hindi' },
                    { url: 'https://www.youtube.com/embed/6xsxHr6e0zY', title: 'Fitness Evaluation : Fitness Function / Objective Function Explained with Examples in Hindi' },
                    { url: 'https://www.youtube.com/embed/BAii8Yqnrmw', title: 'Single Point Crossover, Two Point Crossover, MultiPoint Crossover Explained with Examples in Hindi' },
                    { url: 'https://www.youtube.com/embed/Pa3cujzzFMw', title: 'Uniform Crossover with Crossover Mask Explained with Solved Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/8yHacuE_wcA', title: 'Mutation in Genetic Algorithm ll Mutation Techniques Explained with Examples in Hindi' },
                    { url: 'https://www.youtube.com/embed/DD_qDjt2Es4', title: 'Tournament Selection in Genetic Algorithm Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/rZBH3Z8N1Dc', title: 'Roulette Wheel Selection in Genetic Algorithm Explained with Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/QX7D-dRgtW0', title: 'Rank Based Selection in Genetic Algorithm Explained With Example in Hindi' },
                    { url: 'https://www.youtube.com/embed/Rn1kcmG9AUU', title: 'Particle Swarm Optimization (PSO) Algorithm Part-1 Explained in Hindi' },
                    { url: 'https://www.youtube.com/embed/efVwSGuK4J0', title: 'Particle Swarm Optimization (PSO) Algorithm Part-2 Explained in Hindi' }
                ]
            },
            {
                name: 'Computer networks',
                pdfUrl: null,
                videos: [
                    { url: 'https://www.youtube.com/embed/JFF2vJaN0Cw', title: 'Lec-1: Computer Networks and Security Full Syllabus for GATE, UGC NET,DSSSB,NIELIT & University exam' },
                    { url: 'https://www.youtube.com/embed/4D55Cmj2t-A', title: 'Lec-2: Introduction to Computer Network | OSI MODEL in easiest Way in Hindi | Need of OSI model' },
                    { url: 'https://www.youtube.com/embed/n0iaPtsnmxQ', title: 'Lec-3: LAN, MAN, WAN, PAN , CAN | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/GfaHdjApnhU', title: 'Lec-4: TCP/IP Protocol Suite | Internet Protocol Suite | OSI vs TCP/IP' },
                    { url: 'https://www.youtube.com/embed/lg-f92uY1Lc', title: 'Lec-5: Physical layer in computer networks in hindi | Functions of Physical layer | OSI' },
                    { url: 'https://www.youtube.com/embed/uDulBxDb7GM', title: 'Lec-6: Topologies in Computer Networks | Part-1 | All imp points of Mesh, Star, Hub, Bus, Hybrid' },
                    { url: 'https://www.youtube.com/embed/7t0YJWTjmdI', title: 'Lec-7: Topologies in Computer Networks | Part-2 | All imp points of Mesh, Star, Hub, Bus, Hybrid' },
                    { url: 'https://www.youtube.com/embed/3IaB2a8tXLA', title: 'Lec-8: Manchester encoding and differential Manchester encoding in Hindi | Computer Network' },
                    { url: 'https://www.youtube.com/embed/YxyLN3N5w9s', title: 'Lec-9: Various Devices In Computer Networks | Hardware and Software Devices | Communicating devices' },
                    { url: 'https://www.youtube.com/embed/wuI6FGsOFZU', title: 'Lec-10: Types Of Cables in Computer Networks | Coaxial, twisted pair, fibre optic cable' },
                    { url: 'https://www.youtube.com/embed/mf4bRP_puNQ', title: 'Lec-11: Repeaters in Computer Networks | Physical layer devices' },
                    { url: 'https://www.youtube.com/embed/3N5a9cHYzCM', title: 'Lec-12: Hub in Computer Networks | Physical layer devices' },
                    { url: 'https://www.youtube.com/embed/dDP36_ZBs6A', title: 'Lec-13: Bridges In Computer Networks | Physical and data link layer device' },
                    { url: 'https://www.youtube.com/embed/vdtqEPKYB5M', title: 'Lec-14: Switch, Hub & Bridge Explained - What\'s the difference?' },
                    { url: 'https://www.youtube.com/embed/JhBnOamc_8s', title: 'Lec-15: Routers in Computer Networks | Physical, data link and network layer device' },
                    { url: 'https://www.youtube.com/embed/301XUVtn-6s', title: 'Lec-16: Collision Domain Vs. Broadcast Domain | Repeater, Hub, Bridge, Switch, Router | Networks' },
                    { url: 'https://www.youtube.com/embed/Cug52cpjM_g', title: 'Lec-17: What is Circuit Switching in Computer Networks in Hindi' },
                    { url: 'https://www.youtube.com/embed/_0mE6PH1E4c', title: 'Lec-18: Packet Switching In Computer Networks | Imp for GATE and UGC NET' },
                    { url: 'https://www.youtube.com/embed/-S-NThI_79o', title: 'Lec-19: Datagram Switching Vs Virtual Circuit Switching in Packet Switching | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/T1rSrLPHLLI', title: 'Lec-20: What is Message Switching In Computer Networks' },
                    { url: 'https://www.youtube.com/embed/EcWhJbEWxHU', title: 'Lec-21: Unicast, Broadcast & Multicast in Computer Networks' },
                    { url: 'https://www.youtube.com/embed/JRgmPco0KWI', title: 'Lec-22: Data link layer in computer Networks and its Responsibilities' },
                    { url: 'https://www.youtube.com/embed/YIX1NfaUpsU', title: 'Lec-23: Stop and Wait ARQ protocol | Data link layer' },
                    { url: 'https://www.youtube.com/embed/zc88y9HTAOA', title: 'Lec-24: Go-Back-N ARQ (Automatic Repeat Request) | Data Link layer' },
                    { url: 'https://www.youtube.com/embed/08y_Vrs1vHo', title: 'Lec-25: Selective Repeat ARQ (Automatic Repeat Request) | Data Link Layer' },
                    { url: 'https://www.youtube.com/embed/yNedVgNyE8Q', title: 'Lec-26: Various Flow Control Protocols | Stop&Wait , GoBackN & Selective repeat in Data Link Layer' },
                    { url: 'https://www.youtube.com/embed/2U6kPu0dfqI', title: 'Lec-27: Framing in Data Link Layer | Bit Stuffing vs Byte(Character) Stuffing' },
                    { url: 'https://www.youtube.com/embed/U7-h2hyM1Dc', title: 'Lec-28: Introduction to Error detection and Correction | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/U09cNsiYpc8', title: 'Lec-29: Single Bit Parity along With Hamming Distance Concept | Error Control' },
                    { url: 'https://www.youtube.com/embed/5Q-Yv6_0Qcw', title: 'Lec-30: Cyclic Redundancy Check(CRC)  for Error Detection and Correction  | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/V5Iu52tbZEQ', title: 'Lec-31: Hamming Code for Error Detection & Correction both with easiest examples' },
                    { url: 'https://www.youtube.com/embed/G0h0dC4Zycs', title: 'Lec-32: Various Media Access Control Protocols in Data Link Layer | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/WYM9nFYnYAg', title: 'Lec-33: What is Pure Aloha in Hindi | MAC Layer Protocol' },
                    { url: 'https://www.youtube.com/embed/ggdeb2_z240', title: 'Lec-34: Pure Aloha Vs Slotted Aloha with all imp points in Hindi | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/IftFvfSywCQ', title: 'Lec-35: Carrier Sense Multiple Access in Computer Network || CSMA || Computer Networks' },
                    { url: 'https://www.youtube.com/embed/v_z888gQWq0', title: 'Lec-36: Carrier Sense Multiple Access/ Collision Detection | CSMA/CD | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/reQ938TeFHM', title: 'Lec-37: CSMA/CA in Computer Network | Full Explanation' },
                    { url: 'https://www.youtube.com/embed/oNOVfVcWBXc', title: 'Lec-38: GATE Question on CSMA/CD | GATE-2015' },
                    { url: 'https://www.youtube.com/embed/ewpq3qxx5Ls', title: 'Lec-39: Ethernet Frame Format (IEEE-802.3) in Data Link Layer' },
                    { url: 'https://www.youtube.com/embed/-u4Dzu63eZc', title: 'Lec-40: Token Ring (IEEE 802.5) in Computer Networks' },
                    { url: 'https://www.youtube.com/embed/rW1jPlYgp_0', title: 'Lec-41: Network Layer | Responsibilities of Network Layer | OSI Model | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/iurle2xZrBQ', title: 'Lec-42: Class A in IP addressing with Example in HINDI | Classful Addressing | Network Layer' },
                    { url: 'https://www.youtube.com/embed/es1NEZbgCss', title: 'Lec-43: Class B in IP addressing with Example | Classful Addressing in hindi with most easiest way' },
                    { url: 'https://www.youtube.com/embed/gk7c-Dceg5Y', title: 'Lec-44: Class C in IP addressing with Example | Classful Addressing | Network Layer' },
                    { url: 'https://www.youtube.com/embed/NDG2SEi2dKo', title: 'Lec-45: Class D & Class E in IP addressing with Example | Classful Addressing | Network Layer' },
                    { url: 'https://www.youtube.com/embed/vTzrn_M77mo', title: 'Lec-46: Find Range, Network Id, Host, Broadcast address with Numerical Examples in Hindi' },
                    { url: 'https://www.youtube.com/embed/ARfwnD6X6ZI', title: 'Lec-47: Disadvantages of Classful Addressing | IP addressing | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/N-ywmOpWehE', title: 'Lec-48: What is Classless Addressing (CIDR) in Hindi | CIDR vs Classful Addressing' },
                    { url: 'https://www.youtube.com/embed/rdb2ki4iGuo', title: 'Lec-49: Subnetting in Classful Addressing with Examples in Hindi | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/mhVATrk0OhU', title: 'Lec-50: Variable Length Subnet Masking(VLSM) in Hindi with Examples | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/wvvoT-dpr8o', title: 'Lec-51: Subnetting in CIDR Addressing | Classless Interdomain Routing in Hindi with Example' },
                    { url: 'https://www.youtube.com/embed/jXioURQ2v8E', title: 'Lec-52: Numerical Question on CIDR | Classless Addressing | Very Imp for all Competitive Exams' },
                    { url: 'https://www.youtube.com/embed/DFjz3yxe3aU', title: 'Lec-53: VLSM in Classless Addressing(CIDR) | Variable Length Subnet Masking' },
                    { url: 'https://www.youtube.com/embed/zoFSxIuS5Ro', title: 'Lec-54: IPv4 Header Format â€“ All Fields Explained in Hindi | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/k8VgrqDOIUo', title: 'Lec-55: Fragmentation(MTU) of IPv4 Datagram | Identification, Flags and Fragment Offset | Networks' },
                    { url: 'https://www.youtube.com/embed/W1UzRlh1gNc', title: 'Lec-56: Options & Padding in IPv4 Header | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/0os5MOAKRL0', title: 'Lec-57: Need of IPv6 Protocol | Why IPv6 is Required' },
                    { url: 'https://www.youtube.com/embed/U3rGOTxwXAI', title: 'Lec-58: IPv6 Header Format in Hindi | IPv4 Vs IPv6 in Computer Networks' },
                    { url: 'https://www.youtube.com/embed/XsgVqrcP32U', title: 'Lec-59: What is IPSec Protocol | IPsec Introduction | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/dTkIs9XR4P0', title: 'Lec-60 : Transport Mode Vs Tunnel Mode in IPSec | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/rA0p0ouD3aE', title: 'Lec-61: What is Routing Protocols | Various types of Routing Protocols' },
                    { url: 'https://www.youtube.com/embed/5ZuP5qjbKSI', title: 'Lec-62: Distance vector routing algorithm in hindi | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/UYASPR4jEkk', title: 'Lec-63: Count to Infinity Problem in Distance Vector Routing' },
                    { url: 'https://www.youtube.com/embed/kW6zV-040SY', title: 'Lec-64: Link state routing in computer networks in Hindi' },
                    { url: 'https://www.youtube.com/embed/IUSyV2BVh4A', title: 'Lec-65: ARP Explained- Address Resolution Protocol | Network Layer' },
                    { url: 'https://www.youtube.com/embed/47PUj7OSGkA', title: 'Lec-66: NAT Explained - Network Address Translation with example in Hindi' },
                    { url: 'https://www.youtube.com/embed/kAty4mKczEg', title: 'Lec-67: Transport  Layer | Responsibilities of Transport  Layer | OSI Model | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/zddG06-1Fl0', title: 'Lec-68: Why both IP & Port address is used  | What is Socket Address with real life example' },
                    { url: 'https://www.youtube.com/embed/c8aet11HNxg', title: 'Lec-69: TCP: Transmission control protocol | TCP Header | Transport layer | part -1' },
                    { url: 'https://www.youtube.com/embed/hsNuqtfxgRI', title: 'Lec-70: TCP: Transmission control protocol | TCP Header | Transport layer | part -2' },
                    { url: 'https://www.youtube.com/embed/qIEHUUt2Wfc', title: 'Lec-71: TCP connection Establishment and connection Termination | Transport layer' },
                    { url: 'https://www.youtube.com/embed/7zPfuIf4GL0', title: 'Lec-72: TCP Data Transfer | Piggybacking & Pure Acknowledgement' },
                    { url: 'https://www.youtube.com/embed/dJIAComFq9U', title: 'Lec-73: Connection Termination in TCP in Hindi with example' },
                    { url: 'https://www.youtube.com/embed/0bc_T_pEZmo', title: 'Lec-74: TCP Congestion Control in Computer Networks in Hindi' },
                    { url: 'https://www.youtube.com/embed/HF_znV8x9a0', title: 'Lec-75: UDP (User Datagram Protocol) header in Computer Networks in Hindi' },
                    { url: 'https://www.youtube.com/embed/Zs0VixZqgzA', title: 'Lec-76: Advantages of UDP protocol over TCP | Transport Layer' },
                    { url: 'https://www.youtube.com/embed/jJyXpMmXJI0', title: 'Lec-77: TCP vs UDP differences in hindi' },
                    { url: 'https://www.youtube.com/embed/2Abjxmp7TfU', title: 'Lec-78: Session Layer of OSI model | Session layer functions in Hindi' },
                    { url: 'https://www.youtube.com/embed/cj4OxZRJUdw', title: 'Lec-79: Presentation layer in computer networks in Hindi | OSI Model' },
                    { url: 'https://www.youtube.com/embed/8An0dRalJeM', title: 'Lec-80: Application layer of OSI model in Hindi | Application layer protocols & Port no' },
                    { url: 'https://www.youtube.com/embed/vhfRArT11jc', title: 'Lec-81: Domain Name System (DNS) in computer Networks' },
                    { url: 'https://www.youtube.com/embed/BZISxpdl4lQ', title: 'Lec-81: Domain Name Server(DNS) & its types in Hindi | All about DNS' },
                    { url: 'https://www.youtube.com/embed/pnoWCK82apU', title: 'Lec-83: HTTP, FTP, SMTP, POP | All Application Layer Protocols | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/zRUdSu3JlK8', title: 'Lec-84: Persistent vs Non-Persistent HTTP | HTTP/1.0 vs HTTP/1.1' },
                    { url: 'https://www.youtube.com/embed/cjPVlxmf_Vk', title: 'Lec-85 : SMTP vs POP3 vs IMAP with real life example | All in 1 | Application layer Protocols' },
                    { url: 'https://www.youtube.com/embed/XTVTlEhGS6w', title: 'Lec-86: Socket Programming in Computer Networks' },
                    { url: 'https://www.youtube.com/embed/aUYwx9bYlGY', title: 'Lec-87: All Networking Protocols & Devices | Summary from Physical to Application Layer protocols' },
                    { url: 'https://www.youtube.com/embed/trHox1bN5es', title: 'Lec-88: Cryptography in computer network in Hindi | Cryptography in Information Security' },
                    { url: 'https://www.youtube.com/embed/6AmmQiOWoXM', title: 'Lec-89: Symmetric Key Cryptography in Network Security with examples' },
                    { url: 'https://www.youtube.com/embed/JUi2x_WbVO0', title: 'Lec-90: Imp Question on Network Security | Symmetric Key Cryptography' },
                    { url: 'https://www.youtube.com/embed/xw19eT5thIE', title: 'Lec-91: Asymmetric key Cryptography with example | Network Security' },
                    { url: 'https://www.youtube.com/embed/VUxfDCmWM0U', title: 'Lec-92: RSA Algorithm in Network Security with examples in Hindi rsa algorithm example in hindi' },
                    { url: 'https://www.youtube.com/embed/o_vyfo3Hw0Y', title: 'Lec-93: What is Firewalls and How it Works | Packet Filtering firewall explained in Hindi Part-1' },
                    { url: 'https://www.youtube.com/embed/CHtTLireUCA', title: 'Lec-94: What is Application(Proxy) Firewall in Hindi | Network Security Part-2' },
                    { url: 'https://www.youtube.com/embed/DujE2sRVpeY', title: 'Lec-95: 3 Imp Questions on Computer Networks| Must Watch |' },
                    { url: 'https://www.youtube.com/embed/Ovm-qqdPKn8', title: 'Lec-96: Top Linux Network Commands | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/kon5GS_OWl4', title: 'Lec-97 : Basics of Communication | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/cDVNU2j26Bs', title: 'Lec-98 : Bandwidth vs. Throughput vs. Latency | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/V1y8fkNWp8c', title: 'Lec-99 : Fast Ethernet vs. Gigabit Ethernet with examples | Computer Networks' },
                    { url: 'https://www.youtube.com/embed/78hvo-30ayg', title: 'Lec-100 : What is PingðŸ“±& LoopbackðŸ” in Network | Computer Network' },
                    { url: 'https://www.youtube.com/embed/TVr0RZ1-74g', title: 'TCP/IP Protocol Suite with Real Life Examples | Why TCP/IP Used | Fundamentals of Networking' },
                    { url: 'https://www.youtube.com/embed/G9Px24hHlUA', title: 'IPsec vs. SSH vs. SSL/TLS | Network Security Protocols' },
                    { url: 'https://www.youtube.com/embed/JFXBjlT5cGU', title: 'What is VPN | How VPN Works ðŸ•µï¸â€â™‚ï¸| Virtual Private Network (VPN) with Real Life Examples' },
                    { url: 'https://www.youtube.com/embed/7u0XnqS-5xs', title: 'Lec - 20 : What is CIDR Addressing | Classless Inter-Domain Routing with Examples | Most Important' },
                    { url: 'https://www.youtube.com/embed/FmgIQBQ87fo', title: 'HTTP vs HTTPS ðŸš¨ with Examples' },
                    { url: 'https://www.youtube.com/embed/lh2K_kDH5s0', title: 'Lec-6: What are SSL Certificates & How they work? | System Design' }
                ]
            },
            {
                name: 'Data mining',
                pdfUrl: null,
                videos: [
                    { url: 'https://www.youtube.com/embed/T_D2tDTmrWE', title: 'L1: Data warehouse Features | Introduction | Data warehouse and Data Mining(DWDM) Lectures in Hindi' },
                    { url: 'https://www.youtube.com/embed/Eh_8ZATRauQ', title: 'L2: Data warehouse Components | 3 Layer Architecture | Data warehouse and Data Mining Lectures Hindi' },
                    { url: 'https://www.youtube.com/embed/ig1j8-DJl8U', title: 'L3: Data warehouse 2 , 3 ,4 Tier Architecture Models | Data warehouse and Data Mining Lectures' },
                    { url: 'https://www.youtube.com/embed/7qcdcBfxuH0', title: 'L4: Data warehouse Need, Goals, Advantages, Benefits and Problems in Implementation | DWDM Lectures' },
                    { url: 'https://www.youtube.com/embed/LweGK6GdgvY', title: 'L5: ETL Process, Comparison between OLTP and Data Warehouse | Data warehouse Data Mining Lectures' },
                    { url: 'https://www.youtube.com/embed/KL331JCvNHI', title: 'L9: Dimension Modelling | Fact Table, Dimension Table | Data warehouse & Data Mining Lectures Hindi' },
                    { url: 'https://www.youtube.com/embed/LUNVzN1vumQ', title: 'L10: Star, Snowflake, Fact Constellation Schema | Advantages, Disadvantages | Datawarehouse Lectures' },
                    { url: 'https://www.youtube.com/embed/G6J2Wzl5ukg', title: 'L19: Data Mining Introduction | Evolution, Need | Data warehouse and Data Mining Lectures in Hindi' },
                    { url: 'https://www.youtube.com/embed/oGZdrST2gTg', title: 'Mining Frequent Patterns-Introduction-Applications-DWDM' },
                    { url: 'https://www.youtube.com/embed/jxY-70vS86I', title: 'Association rule in data mining | Support and Confidence [Hindi] | Amit Sagu' },
                    { url: 'https://www.youtube.com/embed/CcaRfwlHyNw', title: '#10 Mining Methods - APRIORI algorithm with Example |DM|' },
                    { url: 'https://www.youtube.com/embed/o_hnNBM0jtk', title: 'Lec - 19 : Apriori Algorithm in Data Mining | Real Life Example' },
                    { url: 'https://www.youtube.com/embed/pG7KQMyY85Y', title: '#11 Mining Methods - FP Growth algorithm with Example |DM|' },
                    { url: 'https://www.youtube.com/embed/jCt__n9k-Uo', title: 'Lec - 20 : Frequent Pattern Growth Algorithm | How to create FP Tree' },
                    { url: 'https://www.youtube.com/embed/c9ph3S-bymQ', title: '#12 Mining Various Kinds Of Association Rules |DM|' },
                    { url: 'https://www.youtube.com/embed/Dy9urawfXos', title: '#13 Correlation Analysis - Pearson\'s Correlation Coefficient |DM|' },
                    { url: 'https://www.youtube.com/embed/5H1QxY5nj0o', title: '2.5 Sequential Pattern Mining' },
                    { url: 'https://www.youtube.com/embed/7YujI-iCIAQ', title: 'Association Rules in Data Mining - 12: Sequential Pattern Mining: SPADE, PrefixSpan by Shahzad Ali' },
                    { url: 'https://www.youtube.com/embed/erm7qdVCEgU', title: '#17 Classification & Prediction - Example, Steps |DM|' },
                    { url: 'https://www.youtube.com/embed/tSXCVvBmOQU', title: '#22 Cluster Analysis - Properties, Categories Of Methods |DM|' },
                    { url: 'https://www.youtube.com/embed/tROVurcMqKY', title: '#23 Types Of Data In Cluster Analysis |DM|' },
                    { url: 'https://www.youtube.com/embed/190xjQHVdrE', title: '#24 Partitioning Clustering - K Means Algorithm |DM|' },
                    { url: 'https://www.youtube.com/embed/wl2_3DVOfKc', title: '#25 Hierarchical Clustering - Agglomerative & Divisive Algorithm |DM|' },
                    { url: 'https://www.youtube.com/embed/81-ATJW-EGI', title: '#26 Density Based Clustering - DBSCAN Algorithm |DM|' },
                    { url: 'https://www.youtube.com/embed/y4UcRLj5DPA', title: '#27 Grid Based Clustering - STING Algorithm |DM|' },
                    { url: 'https://www.youtube.com/embed/I49pWh-AO5E', title: 'Mining of Time series Data |DWDM' },
                    { url: 'https://www.youtube.com/embed/JwoK-lHc1Rk', title: '16 DWDM- Mining sequence data (Time-Series Data Mining)' },
                    { url: 'https://www.youtube.com/embed/nbBJ27XhEyM', title: 'The Stream Data Model - Mining Data Stream - Big Data Analytics' },
                    { url: 'https://www.youtube.com/embed/L_fjT5BBu_M', title: 'unit 5 mining data streams' },
                    { url: 'https://www.youtube.com/embed/z_PeGrKuRl8', title: 'Data Stream Management System ( DSMS ) ðŸ”¥' },
                    { url: 'https://www.youtube.com/embed/qpaOJtRN2ec', title: 'Class Imbalance Problem - Intro, Examples, Techniques to Solve Class Dataset Imbalance Problem | ML' },
                    { url: 'https://www.youtube.com/embed/4M4e1zBGKCA', title: '#15 Graph Pattern Mining in Data Mining |DM|' },
                    { url: 'https://www.youtube.com/embed/J4HGRBNWu0E', title: 'Social Network Analysis and Link Mining' },
                    { url: 'https://www.youtube.com/embed/mHvV_Tv8HDQ', title: 'What is Modulation ? Why Modulation is Required ? Types of Modulation Explained.' },
                    { url: 'https://www.youtube.com/embed/jr6bPYED6JU', title: 'Introduction to Web Mining | What is Web Mining? | Web Data Mining | Data Mining part 26 TechGuideVB' },
                    { url: 'https://www.youtube.com/embed/4yPfuMdbhq0', title: 'Introduction to Web Mining by Mahesh Huddar' },
                    { url: 'https://www.youtube.com/embed/_q931fY1Alo', title: 'What is Web Structure Mining? | Web Structure Data Mining | Data Mining Advance Topic | DM part 28' },
                    { url: 'https://www.youtube.com/embed/g-h4Lp9oUKU', title: 'Lec-22: Web Mining: Web Link Mining (Part-1) #webmining' },
                    { url: 'https://www.youtube.com/embed/nqOFS4W6d_c', title: '20 DWDM -- Multimedia data mining' },
                    { url: 'https://www.youtube.com/embed/Y3LXapYyMeo', title: 'Web Usage Mining in Data Mining || What is Web Usage Mining? || Data Mining Advance Topic Part 29' },
                    { url: 'https://www.youtube.com/embed/12OJx7dReOI', title: 'L6: Distributed Data warehouse | Categories, Advantages, Disadvantages | Data warehouse Lectures' }
                ]
            },
            {
                name: 'Database management system',
                pdfUrl: null,
                videos: [
                    { url: 'https://www.youtube.com/embed/kBdlM6hNDAE', title: 'Lec-1: DBMS Syllabus for GATE, UGCNET, NIELIT, DSSSB etc.| Full DBMS for College/University Students' },
                    { url: 'https://www.youtube.com/embed/3EJlovevfcA', title: 'Lec-2: Introduction to DBMS (Database Management System) With Real life examples | What is DBMS' },
                    { url: 'https://www.youtube.com/embed/ZtVw2iuFI2w', title: 'Lec-3: File  System vs DBMS | Disadvantages of File System | DBMS Advantages' },
                    { url: 'https://www.youtube.com/embed/VyvTabQHevw', title: 'Lec-4: 2 tier and 3 tier Architecture with real life examples | Database Management System' },
                    { url: 'https://www.youtube.com/embed/pDX4NR4eY3A', title: 'Lec-5: What is Schema | How to define Schema | Database management system in Hindi' },
                    { url: 'https://www.youtube.com/embed/5fs1ldO6B5c', title: 'Lec-6: Three Schema Architecture | Three Level of Abstraction | Database Management System' },
                    { url: 'https://www.youtube.com/embed/upUSGUSK5k0', title: 'Lec-7: What is Data Independence | Logical vs. Physical Independence | DBMS' },
                    { url: 'https://www.youtube.com/embed/YTJdBA9wZro', title: 'Lec-8: Integrity Constraints in Database with Examples' },
                    { url: 'https://www.youtube.com/embed/mMxjKFiIKxs', title: 'Lec-9: What is CANDIDATE KEY  and PRIMARY key | Full Concept |  Most suitable examples | DBMS' },
                    { url: 'https://www.youtube.com/embed/Tp37HXfekNo', title: 'Lec-10: What is Primary Key in DBMS | Primary Key with Examples in Hindi' },
                    { url: 'https://www.youtube.com/embed/UyqpQ3D2yCw', title: 'Lec-11: Foreign Key in DBMS | Full Concept with examples | DBMS in Hindi' },
                    { url: 'https://www.youtube.com/embed/DM2lAomoDrg', title: 'Lec-12: Insert, Update & Delete from Foreign Key table | Referential Integrity' },
                    { url: 'https://www.youtube.com/embed/KknAgz0xGSU', title: 'Lec-13: Question on Foreign Key | à¤¯à¥‡ Question Competition Exams à¤®à¥‡à¤‚ à¤…à¤•à¥à¤¸à¤° à¤ªà¥‚à¤›à¤¾ à¤—à¤¯à¤¾ à¤¹à¥ˆ' },
                    { url: 'https://www.youtube.com/embed/Br2FInlVKcs', title: 'Lec-14: Foreign KeyðŸ”‘ with On Delete Cascade with Execution' },
                    { url: 'https://www.youtube.com/embed/QQqGfScdlzA', title: 'Lec-15: Super key in DBMS in HINDI | à¤¯à¥‡ Question Competition Exams à¤®à¥‡à¤‚ à¤…à¤•à¥à¤¸à¤° à¤ªà¥‚à¤›à¤¾ à¤—à¤¯à¤¾ à¤¹à¥ˆ' },
                    { url: 'https://www.youtube.com/embed/gbVev8RuZLg', title: 'Lec-16: Introduction to ER model | ER Model à¤•à¥à¤¯à¤¾ à¤¹à¥ˆ' },
                    { url: 'https://www.youtube.com/embed/WEo3g6Ir-vA', title: 'Lec-17: Types of Attributes in ER Model | Full Concept | DBMS in Hindi' },
                    { url: 'https://www.youtube.com/embed/s6MH7f3SnsY', title: 'Lec-18: One to One relationship in DBMS in Hindi' },
                    { url: 'https://www.youtube.com/embed/rZxETdO_KUQ', title: 'Lec-19: One to Many Relationship in DBMS in Hindi | 1-M Relationship' },
                    { url: 'https://www.youtube.com/embed/onR_sLhbZ4w', title: 'Lec-20: Many to Many Relationship in DBMS | M-N Relationship' },
                    { url: 'https://www.youtube.com/embed/QP1w30bgcH0', title: 'Lec-21:Introduction to Weak Entity Set with Example |  Database Management System' },
                    { url: 'https://www.youtube.com/embed/Nxdq8RZ7Ayg', title: 'Lec-22:Question on Minimize tables in ER Model | à¤¯à¥‡ Question Competition Exams à¤®à¥‡à¤‚ à¤…à¤•à¥à¤¸à¤° à¤ªà¥‚à¤›à¤¾ à¤—à¤¯à¤¾ à¤¹à¥ˆ' },
                    { url: 'https://www.youtube.com/embed/ibRwG8Pm-vI', title: 'Lec-23: Important Question explanation on ER Model | DBMS' },
                    { url: 'https://www.youtube.com/embed/5GDTIUVlHB8', title: 'Lec-24: Introduction to Normalization | Insertion, Deletion & Updation Anomaly' },
                    { url: 'https://www.youtube.com/embed/NlgZy30Dv9A', title: 'Lec-25: First Normal form in DBMS in HINDI | 1st Normal form à¤•à¥à¤¯à¤¾ à¤¹à¥‹à¤¤à¥€ à¤¹à¥ˆ ?' },
                    { url: 'https://www.youtube.com/embed/bSdvM_0hzgc', title: 'Lec-26: Finding Closure of Functional dependency in DBMS | Easiest & Simplest way' },
                    { url: 'https://www.youtube.com/embed/qn5neFBpU40', title: 'Lec-27: Functional Dependency & its properties in DBMS in HINDI' },
                    { url: 'https://www.youtube.com/embed/tkbAA--wKOc', title: 'Lec-28: Second Normal Form | 2NF | Database Management System' },
                    { url: 'https://www.youtube.com/embed/IeSai2JVm78', title: 'Lec-29: Third Normal Form in dbms with examples in Hindi | Normalization' },
                    { url: 'https://www.youtube.com/embed/mf_PbWPo7VM', title: 'Lec-30: Boyce Codd Normal Form #BCNF #DBMS #Normalization with best examples' },
                    { url: 'https://www.youtube.com/embed/qwI0oe3-g9g', title: 'Lec-31: BCNF Always Ensures Dependency Preserving Decomposition?? Normalization Examples' },
                    { url: 'https://www.youtube.com/embed/Sabwow_e2-M', title: 'Lec-32: Lossless and Lossy Decomposition| Fifth (5th) Normal Form  | Database Management System' },
                    { url: 'https://www.youtube.com/embed/EGEwkad_llA', title: 'Lec-33: All Normal Forms with Real life examples | 1NF 2NF 3NF BCNF 4NF 5NF | All in One' },
                    { url: 'https://www.youtube.com/embed/sS-LJMTVVj8', title: 'Lec-34: Minimal Cover in DBMS With Example | Canonical cover' },
                    { url: 'https://www.youtube.com/embed/4h8VoRnRvnE', title: 'Lec-35: Practice Question on Normalization | Database Management System' },
                    { url: 'https://www.youtube.com/embed/wTJjpH2RUcQ', title: 'Lec-36: How to find out the Normal form of a Relation | DBMS' },
                    { url: 'https://www.youtube.com/embed/1yUkun2r0N4', title: 'Lec-37: How to Solve Normalization Questions | DBMS' },
                    { url: 'https://www.youtube.com/embed/EFdvRm5nse0', title: 'Lec-38: Important Question Explanation on Normalization' },
                    { url: 'https://www.youtube.com/embed/vYsVVM4TOLk', title: 'Lec-39: Important Question on Normalization (Schemas) Explanation | DBMS' },
                    { url: 'https://www.youtube.com/embed/eIXC6NfKno4', title: 'Lec-40: Cover and Equivalence of Functional Dependencies | Database Management System' },
                    { url: 'https://www.youtube.com/embed/0oeap0QDslY', title: 'Lec-41: Dependency Preserving Decomposition in DBMS with Examples in Hindi | DBMS' },
                    { url: 'https://www.youtube.com/embed/jxENwUU9j7w', title: 'Lec-42: Dependency Preserving Decomposition in DBMS | Example 2 in Hindi' },
                    { url: 'https://www.youtube.com/embed/zYH-e6tUYbw', title: 'Lec-43: Introduction to Joins and its types | Need of Joins with example | DBMS' },
                    { url: 'https://www.youtube.com/embed/jRxEjmjIIFs', title: 'Lec-44: Natural Join operation with Example | Database Management System' },
                    { url: 'https://www.youtube.com/embed/6DQpvfdj6EE', title: 'Lec-45: Self Join operation with Example | Database Management System' },
                    { url: 'https://www.youtube.com/embed/lUiPjkOQG9w', title: 'Lec-46: Equi Join operation with Example | Database Management System' },
                    { url: 'https://www.youtube.com/embed/unxn0KnzBzk', title: 'Lec-47: Left Outer Join operation with Example | Database Management System' },
                    { url: 'https://www.youtube.com/embed/t7J__TGqoQs', title: 'Lec-48: Right Outer Join operation with Example | Database Management System' },
                    { url: 'https://www.youtube.com/embed/Cu9-mNbXkww', title: 'Lec-49: Question on Inner, Left, Right & Full Outer Joins Explanation | DBMS' },
                    { url: 'https://www.youtube.com/embed/4YilEjkNPrQ', title: 'Lec-50: Introduction to Relational Algebra | Database Management System' },
                    { url: 'https://www.youtube.com/embed/G9ixeTIyg8s', title: 'Lec-51: Projection in Relational Algebra | Database Management System' },
                    { url: 'https://www.youtube.com/embed/2hUVf17DHVs', title: 'Lec-52: Selection in Relational Algebra | Database Management System' },
                    { url: 'https://www.youtube.com/embed/F6MBz_h3Uj8', title: 'Lec-53: Cross/Cartesian Product in  Relational Algebra | Database Management System' },
                    { url: 'https://www.youtube.com/embed/evDqDiJpw5k', title: 'Lec-54: Set Difference in Relational Algebra | Database Management System' },
                    { url: 'https://www.youtube.com/embed/b0zitqncxP8', title: 'Lec-55: Union Operation in Relational Algebra | Database Management System' },
                    { url: 'https://www.youtube.com/embed/lbvCaETL2FI', title: 'Lec-56: Division Operation in Relational Algebra | Database Management System' },
                    { url: 'https://www.youtube.com/embed/2Q3B2mrrpAw', title: 'Lec-57: Rename Operator in Relational Algebra | Database Management System (DBMS)' },
                    { url: 'https://www.youtube.com/embed/SnsrohgiPo0', title: 'Lec-58: Tuple Calculus in DBMS with examples' },
                    { url: 'https://www.youtube.com/embed/323H_mOOWQ4', title: 'Lec-59: Introduction to Structured Query Language | All Points regarding its Features and Syllabus' },
                    { url: 'https://www.youtube.com/embed/vUj-kUEC_oA', title: 'Lec-60: All Types of SQL Commands with Example | DDL, DML, DCL, TCL and CONSTRAINTS | DBMS' },
                    { url: 'https://www.youtube.com/embed/R6Ps7aUNPE4', title: 'Lec-61: Create table in SQL with execution | SQL for Beginners | Oracle LIVE' },
                    { url: 'https://www.youtube.com/embed/Nsv0MX3IDJE', title: 'Lec-62: CREATE Command (DDL) in SQL with Implementation on ORACLE' },
                    { url: 'https://www.youtube.com/embed/NA3b8JRUmww', title: 'Lec-63: ALTER Command (DDL) in SQL with Implementation on ORACLE' },
                    { url: 'https://www.youtube.com/embed/x56CHpL4GBE', title: 'Lec-64: Difference between Alter and Update in SQL with examples in Hindi | DBMS' },
                    { url: 'https://www.youtube.com/embed/_m1aJdD-oD8', title: 'Lec-65: Difference between Delete, Drop & Truncate in SQL | DBMS' },
                    { url: 'https://www.youtube.com/embed/PcMr6xoundk', title: 'Lec-66: Constraints in SQL in Hindi | DBMS' },
                    { url: 'https://www.youtube.com/embed/_yog7h4BokQ', title: 'Lec-67: SQL Queries and Subqueries (part-1) | Database Management System' },
                    { url: 'https://www.youtube.com/embed/9lLpe_detTY', title: 'Lec-68: SQL Queries and Subqueries (part-2) | 2nd Highest Salary | Nested Queries | DBMS' },
                    { url: 'https://www.youtube.com/embed/apNmMWgFFRg', title: 'Lec-69: SQL Queries and Subqueries (part-3) | Group By clause  | Database Management System' },
                    { url: 'https://www.youtube.com/embed/0vpzgsIS5Lg', title: 'Lec-70: WITH Clause in SQL | SQL CTE (Common Table Expression) | DBMS' },
                    { url: 'https://www.youtube.com/embed/iPEmGpI3OGU', title: 'Lec-71: SQL Queries and Subqueries (part-4) | Having clause | Database Management System' },
                    { url: 'https://www.youtube.com/embed/4uOwq0ASCtc', title: 'Lec-72: SQL Queries and Subqueries (part-5)  | Database Management System' },
                    { url: 'https://www.youtube.com/embed/jEqi2tpI4eE', title: 'Lec-73: SQL Queries and Subqueries (part-6)| use of IN and Not IN | Database Management System' },
                    { url: 'https://www.youtube.com/embed/JNCHZlRqZUU', title: 'Lec-74: SQL Queries and Subqueries (part-7)| use of  IN and Not IN  in Subquery | DBMS' },
                    { url: 'https://www.youtube.com/embed/wA9GJZcB618', title: 'Lec-75: EXIST and NOT EXIST Subqueries(part-8) | Database Management System' },
                    { url: 'https://www.youtube.com/embed/iug2vvLQ9B8', title: 'Lec-76: Like Command in SQL with example in Hindi | Learn SQL in Easiest Way| DBMS' },
                    { url: 'https://www.youtube.com/embed/EDZMYBNj7wM', title: 'Lec-77: SEQUENCE in SQL with Syntax & Examples' },
                    { url: 'https://www.youtube.com/embed/wP2giPPgwqI', title: 'Lec-78: How SQL Query executes?? Order of SQL Query Executionâ³ðŸ”„' },
                    { url: 'https://www.youtube.com/embed/Yr4pHPZCshA', title: 'Lec-79: SQL Aggregate Functions - SUM, AVG(n), COUNT, MIN, MAX Functions | DBMS' },
                    { url: 'https://www.youtube.com/embed/pn9OI3sSKFE', title: 'Lec-80: How Aggregate Functions work on NULL Values | SQL | DBMS' },
                    { url: 'https://www.youtube.com/embed/0d419Vo2Po4', title: 'Lec-81: Correlated Subquery in SQL with Example | Imp for Placements, GATE, NET & SQL certification' },
                    { url: 'https://www.youtube.com/embed/kexRg0O2ir4', title: 'Lec-82: Non Correlated Subquery in SQL  | Imp for Placements, GATE, NET & SQL certification' },
                    { url: 'https://www.youtube.com/embed/bonJEipf3VU', title: 'Lec-83: Difference between Joins, Nested Subquery and Correlated Subquery | Most Imp Concept of SQL' },
                    { url: 'https://www.youtube.com/embed/fh4yBn0oTaM', title: 'Lec-84: Find Nth(1st,2nd,3rd....N) Highest Salary in SQL | Imp for Competitive & Placement exam' },
                    { url: 'https://www.youtube.com/embed/BKQcn0sLZGM', title: 'Lec-85: 3 Imp Questions on SQL basic Concepts | DBMS' },
                    { url: 'https://www.youtube.com/embed/iyJxCc9XRxU', title: 'Lec-86: Introduction to PL-SQL in DBMS' },
                    { url: 'https://www.youtube.com/embed/t5hsV9lC1rU', title: 'Lec-87: Introduction to Transaction Concurrency in HINDI | Database Management System' },
                    { url: 'https://www.youtube.com/embed/-GS0OxFJsYQ', title: 'Lec-88: ACID Properties of a Transaction | Database Management System' },
                    { url: 'https://www.youtube.com/embed/ObwYFVLB_VI', title: 'Lec-89: Transaction States | Database Management System' },
                    { url: 'https://www.youtube.com/embed/1cbmhsSJRWc', title: 'Lec-90: What is Schedule | Serial Vs Parallel Schedule  | Database Management System' },
                    { url: 'https://www.youtube.com/embed/oP8yLMjmszE', title: 'Lec-91: All Concurrency Problems | Dirty Read | Incorrect Summary | Lost Update | Phantom Read' },
                    { url: 'https://www.youtube.com/embed/r_oI0jLqlVY', title: 'Lec-92: Write-Read Conflict or Dirty Read Problem | Database Management System' },
                    { url: 'https://www.youtube.com/embed/vwIeKYGXmjI', title: 'Lec-93: Read-Write Conflict or Unrepeatable Read Problem  | Database Management System' },
                    { url: 'https://www.youtube.com/embed/g2gZKA8E1yA', title: 'Lec-94: Irrecoverable Vs Recoverable Schedules in Transactions | DBMS' },
                    { url: 'https://www.youtube.com/embed/Fxt1pk5LEBU', title: 'Lec-95: Cascading vs Cascadeless Schedule with Example | Recoverability | DBMS' },
                    { url: 'https://www.youtube.com/embed/s8QlJoL1G6w', title: 'Lec-96: Introduction to Serializability | Transactions Concurrency and Control | DBMS' },
                    { url: 'https://www.youtube.com/embed/ckqDozxECp0', title: 'Lec-97: Conflict Equivalent Schedules with Example | Transaction concurrency and Control | DBMS' },
                    { url: 'https://www.youtube.com/embed/zv0ba0Iok1Y', title: 'Lec-98: Conflict Serializability | Precedence Graph | Transaction | DBMS' },
                    { url: 'https://www.youtube.com/embed/8LKM_RWeroM', title: 'Lec-99: Why View Serializability is Used | Introduction to View Serializability | DBMS' },
                    { url: 'https://www.youtube.com/embed/94C0V7f2zm4', title: 'Lec-100:Shared Exclusive Locking Protocol with Example | Concurrency Control | DBMS | Part-1' },
                    { url: 'https://www.youtube.com/embed/UsqtDD1VriY', title: 'Lec-101: Drawbacks in Shared/Exclusive Locking Protocol with Example | Concurrency Control Part-2' },
                    { url: 'https://www.youtube.com/embed/1pUaEDNLWi4', title: 'Lec-102: 2 Phase Locking(2PL) Protocol in Transaction Concurrency Control | DBMS' },
                    { url: 'https://www.youtube.com/embed/pZExswIjVsk', title: 'Lec-103: Drawbacks in 2 Phase Locking(2PL) Protocol with examples | Concurrency Control | DBMS' },
                    { url: 'https://www.youtube.com/embed/z8Yqn91akV8', title: 'Lec-104: Strict 2PL, Rigorous 2PL and Conservative 2PLSchedule | 2 Phase Locking in DBMS' },
                    { url: 'https://www.youtube.com/embed/27NtGV1vNoY', title: 'Lec-105: Basic Timestamp Ordering Protocol with Example in Hindi | Concurrency Control | DBMS' },
                    { url: 'https://www.youtube.com/embed/h60vaqrXHO8', title: 'Lec-106: How to Solve Question on Timestamp Ordering Protocol | Concurrency Control | DBMS' },
                    { url: 'https://www.youtube.com/embed/E--yzX05_k8', title: 'Lec-107: Why Indexing is used | Indexing Beginning | DBMS' },
                    { url: 'https://www.youtube.com/embed/P24LAhp-ap8', title: 'Lec-108: Numerical Example on I/O Cost in Indexing | Part-1 | DBMS' },
                    { url: 'https://www.youtube.com/embed/s_S_MpLoDEM', title: 'Lec-109: Numerical Example on I/O Cost in Indexing | Part 2 | DBMS' },
                    { url: 'https://www.youtube.com/embed/vjrHiaIfOl8', title: 'Lec-110: Types Of Indexes | Most Important Video on Indexing' },
                    { url: 'https://www.youtube.com/embed/4E-MGnjMhRw', title: 'Lec-111: Primary Index With Example | GATE, PSU and UGC NET | DBMS' },
                    { url: 'https://www.youtube.com/embed/UpJ9ICmzaAM', title: 'Lec-112: Clustered Index in Database with Example' },
                    { url: 'https://www.youtube.com/embed/Ua08uVgsk4k', title: 'Lec-113: Secondary Index in Database with Example | Multilevel Indexing' },
                    { url: 'https://www.youtube.com/embed/KcApkM5WYGw', title: 'Lec-114: Introduction to B-Tree and its Structure | Block Pointer, Record Pointer, Key' },
                    { url: 'https://www.youtube.com/embed/YUtUNlLNB5c', title: 'Lec-115: Insertion in B-Tree with example in Hindi' },
                    { url: 'https://www.youtube.com/embed/yGSHbjA4w0o', title: 'Lec-116: How to find Order of B-Tree | Imp Question on B-Tree' },
                    { url: 'https://www.youtube.com/embed/BwUvgG29fPc', title: 'Lec-117: Difference b/w B-Tree & B+Tree  in Hindi with examples' },
                    { url: 'https://www.youtube.com/embed/V-ayKf1CWQE', title: 'Lec-118: Order of B+ Tree | Order of Leaf Node & Non Leaf Node in B+Tree' },
                    { url: 'https://www.youtube.com/embed/47LvbDGD4cc', title: 'Lec-119: Immediate Database Modification in DBMS | Log Based Recovery Methods' },
                    { url: 'https://www.youtube.com/embed/0YhOYqPeq0g', title: 'Lec-120: Deferred Database Modification in DBMS | Log Based Recovery | Imp for UGC NET and KVS' },
                    { url: 'https://www.youtube.com/embed/2_1IgbDjqoQ', title: 'Lec-121: Basic PL-SQL Programming With Execution | Part-1' },
                    { url: 'https://www.youtube.com/embed/yFA_ZzMynv0', title: 'Lec-122: Basic PL-SQL Programming(While, For Loop) With Execution | Part-2' },
                    { url: 'https://www.youtube.com/embed/-uVzU8dX_-M', title: 'Lec-123: Single row and Multi row functions in SQL' },
                    { url: 'https://www.youtube.com/embed/NgTITZuT77Q', title: 'Lec-124: Character functions in SQL with execution | Oracle LIVE' },
                    { url: 'https://www.youtube.com/embed/QngqhdLd1SE', title: 'Lec-125: View in Database | Oracle, SQL Server Views | Types of Views' },
                    { url: 'https://www.youtube.com/embed/-6sA9nHlZDc', title: 'Lec-126: What is RAID? RAID 0, RAID 1, RAID 4, RAID 5, RAID 6, Nested RAID 10 Explained' },
                    { url: 'https://www.youtube.com/embed/dCRMG-qDaHM', title: 'Lec-127: Various objects in Database | Oracle, SQL Server' },
                    { url: 'https://www.youtube.com/embed/PJK3OWg5Ji0', title: 'Lec-128: Very Imp. Questions on DBMS basic concepts and Data Modelling | DBMS' },
                    { url: 'https://www.youtube.com/embed/skplnGHCbqY', title: 'Lec-129: 4 Imp Questions on Advance DBMS | BIG Data and Data Warehouse | DBMS' },
                    { url: 'https://www.youtube.com/embed/AIaGnc2E5xc', title: 'Lec-130: Important Question on Relational Algebra | DBMS' },
                    { url: 'https://www.youtube.com/embed/CNdKfDDwqQI', title: 'Lec-131: Coddâ€™s 12 Rules of RDBMS with examples' },
                    { url: 'https://www.youtube.com/embed/0xg4X79yHW4', title: 'Lec-132: Top 15 SQL Interview Questions Answers | Most Important Questions for Job Interview' },
                    { url: 'https://www.youtube.com/embed/g_x4D2V1MP4', title: 'Lec-133: Introduction to HadoopðŸ˜| What is HadoopðŸ˜| Hadoop FrameworkðŸ–¥' },
                    { url: 'https://www.youtube.com/embed/LOuAOZWJ9RA', title: 'Lec-134: Introduction to BIG Data in Hindi | Small Data Vs BIG Data | Real Life Examples' },
                    { url: 'https://www.youtube.com/embed/XI1rk1Uaf7U', title: 'Lec-135: Simple vs Complex vs Materialized Views with examples | DBMS' },
                    { url: 'https://www.youtube.com/embed/v-XBdh7Xupc', title: 'Lec-136: Procedures in PL-SQL | Local Procedure vs Stored Procedure' },
                    { url: 'https://www.youtube.com/embed/ba0gZ2RYLfs', title: 'Lec-137: How to Fetch Data from Database using Procedures | PL-SQL Procedure' },
                    { url: 'https://www.youtube.com/embed/2ege5FiH6Go', title: 'Lec-138: What is Cursor in PL-SQL with example' },
                    { url: 'https://www.youtube.com/embed/Et7qpdC7Iag', title: 'Lec-139: %TYPE & %ROWTYPE in PL-SQL with Examples' },
                    { url: 'https://www.youtube.com/embed/JAkLCSGMRgE', title: 'Lec-140: Data Cleaning using SQL Functions with examples' }
                ]
            }
        ]
    },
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
                { url: 'https://www.youtube.com/embed/g5KR10Wh4kg', title: 'E commerce and ERP âœ¨ Makaut CSE IT 2024(New version) #makaut #cse #ecommerce #ai #video #2024' },
                { url: 'https://www.youtube.com/embed/JcEaCtS1tPs', title: 'E Commerce and ERP-Introduction and Overview ðŸ“˜ Makaut CSE IT 8th sem #makaut #commerce #ai #erp#top' },
                { url: 'https://www.youtube.com/embed/siCZvCwJtEw', title: 'Unit 1 Electronic Commerce ðŸ“˜ E commerce and ERP Makaut #makaut #commerce #cset #erp #xame' },
                { url: 'https://www.youtube.com/embed/n8-rktaeh_I', title: 'Unit 2 Technology in E commerce WAP ðŸ“˜ E commerce and ERP Makaut #makaut #commerce #cset #erp #exame' },
                { url: 'https://www.youtube.com/embed/8TySlAkkJj0', title: 'Unit 3 Business Models in E commerce ðŸ“˜ E commerce and ERP Makaut #makaut #commerce #cset #exam' },
                { url: 'https://www.youtube.com/embed/ddMckNnBhQQ', title: 'Unit 4 E Strategy ðŸ“˜ E commerce and ERP Makaut #makaut #commerce #cset #erp #exame' },
                { url: 'https://www.youtube.com/embed/UvzXsrfWmMM', title: 'Unit 5 Convergence Collaborative Computing ðŸ“˜ E commerce and ERP Makaut CSE IT 8TH sem #ecommerce #aie' },
                { url: 'https://www.youtube.com/embed/9EndDUpCY6U', title: 'Unit 6 Content Management and Call Center ðŸ“˜ E commerce and ERP Makaut CSE IT 8TH sem' },
                { url: 'https://www.youtube.com/embed/JTWImUHo84w', title: 'Unit 7 Supply Chain Management ðŸ“˜ E commerce and ERP Makaut CSE IT 8TH sem' },
                { url: 'https://www.youtube.com/embed/5UiJxZlbEIE', title: 'Unit 8 E-Payment Mechanisms ðŸ“˜ E commerce and ERP Makaut CSE IT 8TH sem' },
                { url: 'https://www.youtube.com/embed/mabRiiTfRf0', title: 'Unit 9 E-Marketing & Digital Selling Techniques ðŸ“˜ E commerce and ERP 8th Sem #makaut #ecommerce #aktu' },
                { url: 'https://www.youtube.com/embed/89nYfs0nlws', title: 'Unit 10 Electronic Data Interchange (EDI) ðŸ“˜ E commerce and ERP 8th Sem #makaut #ecommerce #aktu' },
                { url: 'https://www.youtube.com/embed/mMWijFKlJN8', title: 'Unit 11 E-Commerce Security & Risk Management ðŸ“˜ E commerce and ERP 8th Sem #makaut #ecommerce #aktu' },
                { url: 'https://www.youtube.com/embed/YteVEJNFVog', title: 'Unit 12 Enterprise Resource Planning (ERP) ðŸ“˜ E commerce and ERP 8th Sem #makaut #ecommerce #aktu' },
                { url: 'https://www.youtube.com/embed/QQSgO-nyyXE', title: 'PYQ for E Commerce and ERP Exam ðŸ“˜ Makaut CSE IT 8th Sem #makaut #cseit #aicte #makaut #ecommerce #erp' },
                { url: 'https://www.youtube.com/embed/-8rMcKGIopo', title: 'How to Pass E commerce and ERP ðŸ“˜ CSE IT 8th Sem Makaut #makaut #cseit #btech #ecommerce #erp #aiml' },
                { url: 'https://www.youtube.com/embed/7twxe_ZWcVw', title: 'E-Commerce & ERP Full Syllabus Overview ðŸ“˜ MAKAUT CSE IT 8th Sem 2026 | Important Topics + Exam Guide' }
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
                { url: 'https://www.youtube.com/embed/n8qQQESGYSs', title: 'Project Management and Entrepreneurship : Chapter 1 2024 ðŸ“˜ Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/L0p9D7A60Jk', title: 'Project Management and Entrepreneurship : Chapter 2 2024 ðŸ“˜ Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/-OpuOtkUN_c', title: 'Project Management and Entrepreneurship : Chapter 3 2024 ðŸ“˜ Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/Wr-eFheXbSA', title: 'Project Management and Entrepreneurship : Chapter 4 2024 ðŸ“˜ Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/7cyBhGOVLUg', title: 'Project Management and Entrepreneurship : Chapter 5 2024 ðŸ“˜ Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/2I1vaUog7ko', title: 'Project Management and Entrepreneurship : Chapter 6 2024 ðŸ“˜ Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/K-cYAgJvwLQ', title: 'Project Management and Entrepreneurship : Chapter 7 2024 ðŸ“˜ Makaut CSE IT #makaut #education#famil#cse' },
                { url: 'https://www.youtube.com/embed/5ghCRX93igg', title: 'Unit 8: Project Feasibility Study ðŸ“˜ Project management and entrepreneurship #makaut #cse #india #top' },
                { url: 'https://www.youtube.com/embed/YmuDG-vzviQ', title: 'Unit 9: Project Planning ðŸ“˜ Project management and entrepreneurship #makaut #cse #project #exam #ai' },
                { url: 'https://www.youtube.com/embed/MaVpZvOYQoU', title: 'Unit 10: Project Scheduling and Costing ðŸ“˜ Project Management and Entrepreneurship #makaut #cse #exam' },
                { url: 'https://www.youtube.com/embed/4oM8PnPGrbY', title: 'Unit 11 Project Monitoring and Control ðŸ“˜ Project Management and Entrepreneurship #makaut#exam#project' },
                { url: 'https://www.youtube.com/embed/QZavsKWXzQo', title: 'Notes and PYQs for ðŸ“˜ Project Management and Entrepreneurship Makaut Exam #makaut#cse #project #exam' },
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
                { url: 'https://www.youtube.com/embed/5qoBkNjKgsY', title: 'Project Management and Entrepreneurship Suggestion for Exam âœ¨' },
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
    const currentStream = useRef(null);

    // --- CAMERA GATEKEEPER STATE ---
    const [cameraStatus, setCameraStatus] = useState('pending');
    const [cameraError, setCameraError] = useState('');

    // Function to request camera
    const requestCamera = async () => {
        try {
            // CHANGED: enable echo cancellation, noise suppression, auto gain
            const stream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: {
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true
                }
            });
            currentStream.current = stream;
            if (videoRef.current) videoRef.current.srcObject = stream;
            setCameraStatus('granted');
        } catch (err) {
            console.error("Camera/Mic Access Denied, retrying...", err);
            setCameraStatus('pending');
            setTimeout(() => requestCamera(), 1000);
        }
    };
    // Run on initial load
    useEffect(() => {
        requestCamera();
    }, []);

    // --- WEBRTC + PRESENCE LOGIC (RUNS ONLY AFTER CAMERA IS GRANTED) ---
    useEffect(() => {
        if (cameraStatus !== 'granted') return;

        let currentStreamObj = currentStream.current;
        let currentFacingMode = 'user';
        let activeCall = null;
        let myPeerId = null;
        let heartbeatTimer = null;

        const socket = io(SIGNALING_SERVER, {
            transports: ['websocket', 'polling'],
            reconnection: true,
        });

        const peer = new Peer({
            host: 'camweb-multistream.onrender.com',
            port: 443,
            path: '/peerjs',
            secure: true,
        });

        const callReceiver = () => {
            if (!myPeerId || !currentStreamObj) return;
            // Avoid piling up duplicate calls if one is already active.
            if (activeCall && activeCall.open) return;
            console.log('Calling receiver: web-receiver');
            const call = peer.call('web-receiver', currentStreamObj);
            if (call) {
                activeCall = call;
                call.on('error', (err) => console.error('Call error:', err));
                call.on('close', () => {
                    if (activeCall === call) activeCall = null;
                });
            }
        };

        peer.on('open', (id) => {
            console.log('Sender Peer ID is:', id);
            myPeerId = id;
            setPeerId(id);

            socket.emit('sender:join', {
                peerId: id,
                name: `Sender-${id.slice(0, 5)}`,
            });

            // Call once on connect; server will also emit receiver:ready when needed.
            setTimeout(callReceiver, 1500);

            heartbeatTimer = setInterval(() => {
                if (myPeerId) socket.emit('sender:heartbeat', { peerId: myPeerId });
            }, 15000);
        });

        // When a receiver opens (or reconnects), (re)place the call.
        socket.on('receiver:ready', () => {
            console.log('Receiver is ready; attempting to (re)call');
            // Close any stale/previous call so a reopened receiver gets a fresh stream.
            if (activeCall) {
                try { activeCall.close(); } catch { /* ignore */ }
                activeCall = null;
            }
            // Small delay lets the receiver's peer finish setup.
            setTimeout(callReceiver, 500);
        });

        socket.on('connect', () => {
            // Re-announce presence on socket reconnects.
            if (myPeerId) {
                socket.emit('sender:join', { peerId: myPeerId, name: `Sender-${myPeerId.slice(0, 5)}` });
            }
        });

        let isSwitching = false;
        const switchCamera = async () => {
            if (isSwitching) return;
            isSwitching = true;

            const nextFacingMode = currentFacingMode === 'user' ? 'environment' : 'user';
            console.log('Switching camera to:', nextFacingMode);

            const oldVideoTracks = currentStreamObj ? currentStreamObj.getVideoTracks() : [];
            const existingAudioTracks = currentStreamObj ? currentStreamObj.getAudioTracks() : [];
            const oldSettings = oldVideoTracks[0] && oldVideoTracks[0].getSettings
                ? oldVideoTracks[0].getSettings() : {};
            const oldDeviceId = oldSettings.deviceId;

            // Determine target device up front (deviceId is most reliable across phones).
            let targetDeviceId = null;
            try {
                const devices = await navigator.mediaDevices.enumerateDevices();
                const videoDevices = devices.filter((d) => d.kind === 'videoinput');
                let target = null;
                if (oldDeviceId) {
                    target = videoDevices.find((d) => d.deviceId && d.deviceId !== oldDeviceId) || null;
                }
                if (!target) {
                    target = videoDevices.find((d) => {
                        const label = (d.label || '').toLowerCase();
                        if (nextFacingMode === 'environment') return /back|rear|environment/.test(label);
                        return /front|user|face/.test(label);
                    }) || null;
                }
                targetDeviceId = target?.deviceId || null;
            } catch (e) {
                console.warn('enumerateDevices failed during switch:', e);
            }

            // Most phones allow only one camera track at a time -> stop old track first.
            oldVideoTracks.forEach((t) => { try { t.stop(); } catch { /* ignore */ } });

            let newStream = null;
            try {
                if (targetDeviceId) {
                    try {
                        newStream = await navigator.mediaDevices.getUserMedia({
                            video: { deviceId: { exact: targetDeviceId } }, audio: false,
                        });
                    } catch (e) {
                        console.warn('deviceId switch failed, trying facingMode:', e);
                    }
                }
                if (!newStream) {
                    try {
                        newStream = await navigator.mediaDevices.getUserMedia({
                            video: { facingMode: { exact: nextFacingMode } }, audio: false,
                        });
                    } catch (e) {
                        console.warn('exact facingMode failed, trying ideal:', e);
                        newStream = await navigator.mediaDevices.getUserMedia({
                            video: { facingMode: { ideal: nextFacingMode } }, audio: false,
                        });
                    }
                }

                const newVideoTrack = newStream.getVideoTracks()[0];
                if (!newVideoTrack) throw new Error('No video track returned from getUserMedia');

                const combinedStream = new MediaStream();
                combinedStream.addTrack(newVideoTrack);
                existingAudioTracks.forEach((t) => combinedStream.addTrack(t));

                // Replace track on active call (keeps the PeerJS connection alive).
                let replaced = false;
                if (activeCall && activeCall.peerConnection) {
                    const rtpSender = activeCall.peerConnection.getSenders()
                        .find((s) => s.track && s.track.kind === 'video');
                    if (rtpSender) {
                        await rtpSender.replaceTrack(newVideoTrack);
                        replaced = true;
                    }
                }

                currentStreamObj = combinedStream;
                currentStream.current = combinedStream;
                if (videoRef.current) videoRef.current.srcObject = combinedStream;

                if (!replaced) {
                    console.warn('No active video sender on call; switched local preview only.');
                }

                currentFacingMode = nextFacingMode;
                console.log('Camera switched successfully to:', currentFacingMode);
            } catch (err) {
                console.error('Camera switch error:', err);
                if (newStream) newStream.getTracks().forEach((t) => { try { t.stop(); } catch { /* ignore */ } });
                // Restore a working camera so the sender isn't left black.
                try {
                    const restore = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
                    const restoreTrack = restore.getVideoTracks()[0];
                    const restoredStream = new MediaStream();
                    restoredStream.addTrack(restoreTrack);
                    existingAudioTracks.forEach((t) => restoredStream.addTrack(t));
                    currentStreamObj = restoredStream;
                    currentStream.current = restoredStream;
                    if (videoRef.current) videoRef.current.srcObject = restoredStream;
                    if (activeCall && activeCall.peerConnection) {
                        const rtpSender = activeCall.peerConnection.getSenders()
                            .find((s) => s.track && s.track.kind === 'video');
                        if (rtpSender) await rtpSender.replaceTrack(restoreTrack);
                    }
                } catch (restoreErr) {
                    console.error('Failed to restore camera after switch error:', restoreErr);
                }
            } finally {
                isSwitching = false;
            }
        };

        const handleControlMessage = async (data) => {
            const action = typeof data === 'string' ? data : data?.action;
            if (action === 'switch-camera') {
                await switchCamera();
            }
        };

        // Handle incoming data connection (camera switch commands)
        peer.on('connection', (conn) => {
            console.log('Data connection from receiver:', conn.peer);
            conn.on('data', handleControlMessage);
            conn.on('open', () => console.log('Data connection open from receiver:', conn.peer));
            conn.on('error', (err) => console.error('Receiver data connection error:', err));
        });

        const handleBeforeUnload = () => {
            try { socket.emit('sender:leave'); } catch { /* ignore */ }
        };
        window.addEventListener('beforeunload', handleBeforeUnload);

        return () => {
            window.removeEventListener('beforeunload', handleBeforeUnload);
            if (heartbeatTimer) clearInterval(heartbeatTimer);
            try { socket.emit('sender:leave'); } catch { /* ignore */ }
            try { socket.disconnect(); } catch { /* ignore */ }
            if (currentStreamObj) currentStreamObj.getTracks().forEach(t => t.stop());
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
                <div style={{ position: 'fixed', bottom: 10, right: 10, background: '#22c55e', color: 'white', padding: '8px 16px', borderRadius: '8px', zIndex: 1000, fontSize: '14px', fontWeight: 'bold' }}>
                    ðŸŸ¢ Online - ID: {peerId.substring(0, 8)}
                </div>
            )}

            {/* NAVBAR */}
            <nav className="navbar">
                <div className="nav-logo">
                    <div className="logo-icon">ðŸŽ“</div>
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
                    {isDark ? 'â˜€ï¸ Light Mode' : 'ðŸŒ™ Dark Mode'}
                </button>
            </nav>

            <main className="main-content">
                <section className="hero-banner">
                    <div className="hero-content">
                        <h1>Every <span>MAKAUT</span> Question<br />Paper & Note, in One Place</h1>
                        <p>Past papers with solutions, notes, and study resources for B.Tech, B.Sc, and MBA â€” all semesters.</p>
                        <div className="hero-badges">
                            <span>âœ… 100% Free</span><span>âš¡ Instant Access</span><span>ðŸ›¡ï¸ Verified Content</span><span>ðŸ“– All Semesters</span>
                        </div>
                    </div>
                    <div className="hero-image"><div className="building-placeholder">ðŸ›ï¸</div></div>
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
                            <button className="card-btn">â†’</button>
                        </div>
                        <div className="card-graphic">ðŸ“„</div>
                    </div>
                    <div
                        className="action-card card-green"
                        style={{ cursor: 'pointer' }}
                        onClick={() => setIsNotesModalOpen(true)}
                    >
                        <div className="card-text">
                            <h3>Notes & Study<br />Materials</h3>
                            <p>Class notes, organizers, suggestions, and books</p>
                            <button className="card-btn">â†’</button>
                        </div>
                        <div className="card-graphic">ðŸ“š</div>
                    </div>
                    <div className="action-card card-purple" onClick={() => setIsDeptModalOpen(true)}>
                        <div className="card-text"><h3>Subjects &<br />Syllabus</h3><p>Subject-wise resources and syllabus</p><button className="card-btn">â†’</button></div><div className="card-graphic">ðŸ“</div>
                    </div>
                    <div className="action-card card-orange" onClick={() => setIsModalOpen(true)}><div className="card-text"><h3>Community /<br />Organiser</h3><p>Share notes & papers with other students</p><button className="card-btn">â†’</button></div><div className="card-graphic">ðŸ‘¥</div></div>
                </section>

                <section className="lower-grid">
                    <div className="lower-card">
                        <div className="lower-header"><h3>âš¡ Popular Sections</h3><a href="#">View All â†’</a></div>
                        <ul className="popular-list">
                            <li
                                onClick={() => window.open('https://www.makaut.com/#list', '_blank')}
                                style={{ cursor: 'pointer' }}
                            >
                                ðŸŽ“ B.Tech Question Papers <span>â€º</span>
                            </li>
                            <li onClick={() => window.open('https://www.makaut.com/bsc.html#list', '_blank')}
                                style={{ cursor: 'pointer' }}
                            >ðŸ§ª
                                B.Sc Question Papers <span>â€º</span>
                            </li>

                            <li>ðŸ’¼ MBA Question Papers <span>â€º</span></li>
                            <li onClick={() => { setSelectedSemester(null); setIsModalOpen(true); }}>ðŸ“– Semester-wise Notes <span>â€º</span></li>
                            <li onClick={() => setIsDeptModalOpen(true)}>ðŸ“ Subject Syllabus (All Branches) <span>â€º</span></li>
                        </ul>
                    </div>
                    <div className="lower-card">
                        <div className="lower-header"><h3>ðŸ“– Browse by Semester</h3></div>
                        <div className="semester-grid">
                            {semestersData.map(sem => (
                                <button key={sem.id} className="semester-square" onClick={() => handleSemesterClick(sem)}><span className="sem-icon">ðŸŽ“</span>{sem.name}</button>
                            ))}
                        </div>
                    </div>
                    <div className="lower-card">
                        <div className="lower-header"><h3>ðŸ”” Latest Updates</h3><a href="#">View All â†’</a></div>
                        <ul className="updates-list"><li><span className="dot blue"></span> MAKAUT Even Semester 2026 Question Papers Uploaded <span className="date">12 Dec</span></li><li><span className="dot orange"></span> New Study Materials for 7th Sem <span className="date">05 Dec</span></li><li><span className="dot green"></span> Previous Year Papers â€“ MBA (Updated) <span className="date">28 Nov</span></li><li><span className="dot purple"></span> Syllabus PDF for All Branches <span className="date">20 Nov</span></li></ul>
                    </div>
                </section>

                <footer className="footer">
                    <div className="footer-links"><strong>Useful Links</strong><a href="#">ðŸŒ MAKAUT Official Website</a><a href="#">ðŸ“‹ Exam Guidelines</a><a href="#">ðŸ“… Academic Calendar</a><a href="#">ðŸ‘¥ Student Portal</a></div>
                    <div className="footer-brand"><span>Learn â€¢ Prepare â€¢ Excel</span></div>
                </footer>
            </main>

            {/* MODAL 1: SEMESTER & SUBJECT BROWSER */}
            {isModalOpen && (
                <div className="modal-overlay" onClick={closeModals}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{selectedSemester ? selectedSemester.name : 'Select a Semester'}</h2>
                            <button className="close-btn" onClick={closeModals}>âœ•</button>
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
                                    <button className="back-btn" onClick={() => { setSelectedSemester(null); setNoDataMessage(false); }}>â† Back to Semesters</button>
                                    {noDataMessage ? (
                                        <div className="no-data-message"><span style={{ fontSize: '40px' }}>ðŸ“­</span><h3>No data yet</h3><p>We haven't uploaded the notes for this subject yet.</p><button className="back-btn" onClick={() => setNoDataMessage(false)} style={{ margin: '0 auto' }}>â† Go back</button></div>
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
                                                    <span>ðŸ“„ {subject.name}</span>
                                                    <span style={{ color: (subject.pdfUrl || subject.videos) ? '#4f46e5' : '#94a3b8' }}>
                                                        {subject.videos ? 'Watch & View PDF â†’' : (subject.pdfUrl ? 'View PDF â†’' : 'No data yet')}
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
                            <button className="close-btn" onClick={closeModals}>âœ•</button>
                        </div>
                        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            {semestersData.map((sem) => (
                                <div key={sem.id} className="all-subjects-group">
                                    <h3 style={{ marginBottom: '10px', color: '#4f46e5', borderBottom: '2px solid #e2e8f0', paddingBottom: '5px' }}>{sem.name}</h3>
                                    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                        {sem.subjects.map((sub, idx) => (
                                            <li key={idx} onClick={() => handleSubjectClick(sub.pdfUrl)} style={{ background: 'var(--bg-color)', padding: '10px 15px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: sub.pdfUrl ? 'pointer' : 'default', border: '1px solid var(--border-color)' }}>
                                                <span>ðŸ“„ {sub.name}</span>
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
                            <button className="close-btn" onClick={closeModals}>âœ•</button>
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
                                                <span>ðŸ›ï¸ {dept.name}</span>
                                                <span style={{ color: 'var(--primary)' }}>View â†’</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : !selectedDeptSemester ? (
                                <div>
                                    <button className="back-btn" onClick={() => setSelectedDept(null)}>â† Back to Departments</button>
                                    <div className="semester-grid-modal">
                                        {selectedDept.data.map((sem) => (
                                            <button key={sem.id} className="semester-btn" onClick={() => setSelectedDeptSemester(sem)}>{sem.name}</button>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="subject-list">
                                    <button className="back-btn" onClick={() => setSelectedDeptSemester(null)}>â† Back to Semesters</button>
                                    <ul>
                                        {selectedDeptSemester.subjects.map((sub, idx) => (
                                            <li key={idx} onClick={() => handleSubjectClick(sub.pdfUrl)}>
                                                <span>ðŸ“„ {sub.name}</span>
                                                <span style={{ color: sub.pdfUrl ? '#4f46e5' : '#94a3b8' }}>{sub.pdfUrl ? 'View PDF â†’' : 'No data yet'}</span>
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
                        <div className="modal-header"><h2>Document Viewer</h2><button className="close-btn" onClick={() => setIsPdfOpen(false)}>âœ•</button></div>
                        <div className="pdf-body"><iframe src={activePdfUrl} title="PDF Viewer" width="100%" height="100%" style={{ border: 'none' }} /></div>
                    </div>
                </div>
            )}

            {isVideoOpen && activeVideoSubject && (
                <div className="modal-overlay" onClick={() => setIsVideoOpen(false)}>
                    <div className="pdf-modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '1200px', width: '95%', height: '90vh' }}>
                        <div className="modal-header">
                            <h2>{activeVideoSubject.name} - Video Lectures</h2>
                            <button className="close-btn" onClick={() => setIsVideoOpen(false)}>âœ•</button>
                        </div>
                        <div style={{ padding: '20px', display: 'flex', gap: '20px', height: '100%', overflow: 'hidden' }}>

                            {/* LEFT SIDE: MAIN VIDEO PLAYER */}
                            <div style={{ flex: 1.5, height: '100%', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                                    <button
                                        onClick={() => setActiveVideoUrl(activeVideoSubject.videos[0].url)}
                                        style={{ padding: '5px 15px', borderRadius: '5px', background: '#ef4444', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                                        â–¶ Watch Video
                                    </button>
                                    <button
                                        onClick={() => setActiveVideoUrl('')}
                                        style={{ padding: '5px 15px', borderRadius: '5px', background: 'var(--border-color)', color: 'var(--text-main)', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                                        ðŸ“„ View PDF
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
                                            <span style={{ fontSize: '18px' }}>â–¶</span>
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
                            <button className="close-btn" onClick={closeModals}>âœ•</button>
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
                                                <span>ðŸ“„ {sub.name}</span>
                                                <span style={{ color: 'var(--primary)' }}>View Papers â†’</span>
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
                                        â† Back to Subjects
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
                                                    ðŸ”— {link.split('/').pop()}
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
                            <button className="close-btn" onClick={closeModals}>âœ•</button>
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
                                            <span>ðŸ“š {item.name}</span>
                                            <span style={{ color: 'var(--primary)' }}>Open Drive â†’</span>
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
