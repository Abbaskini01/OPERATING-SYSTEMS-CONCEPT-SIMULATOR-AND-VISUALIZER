
VISVESVARAYA TECHNOLOGICAL UNIVERSITY
JNANASANGAMA, BELAGAVI - 590018

A MINI PROJECT REPORT
ON

“OPERATING SYSTEMS CONCEPT SIMULATOR AND VISUALIZER”

Submitted in partial fulfillment of the requirements for the award of the degree of

BACHELOR OF ENGINEERING
IN
COMPUTER SCIENCE AND ENGINEERING

Submitted By

[STUDENT NAME]
[USN PLACEHOLDER]

Under the Guidance of

[GUIDE NAME]
[DESIGNATION]
[DEPARTMENT]

[COLLEGE LOGO / NAME]
[COLLEGE ADDRESS]

2024-2025

***

STUDENT DECLARATION

I, [STUDENT NAME], student of III Semester B.E. in Computer Science and Engineering, [COLLEGE NAME], hereby declare that the Mini Project entitled “OPERATING SYSTEMS CONCEPT SIMULATOR AND VISUALIZER” has been carried out by me under the supervision of [GUIDE NAME], [DESIGNATION], Department of Computer Science and Engineering, in partial fulfillment of the requirements for the award of the degree of Bachelor of Engineering in Computer Science and Engineering of Visvesvaraya Technological University, Belagavi during the academic year 2024-2025.

The results embodied in this report have not been submitted to any other university or institute for the award of any degree or diploma.

Place: [CITY]
Date: [DATE]

[STUDENT NAME]
[USN PLACEHOLDER]

***

CERTIFICATE

This is to certify that the Mini Project work entitled “OPERATING SYSTEMS CONCEPT SIMULATOR AND VISUALIZER” has been successfully carried out by [STUDENT NAME] (USN: [USN PLACEHOLDER]), a bonafide student of [COLLEGE NAME], in partial fulfillment for the award of Bachelor of Engineering in Computer Science and Engineering of the Visvesvaraya Technological University, Belagavi during the academic year 2024-2025. It is certified that all corrections/suggestions indicated for Internal Assessment have been incorporated in the Report deposited in the departmental library. The project report has been approved as it satisfies the academic requirements in respect of Mini Project work prescribed for the said Degree.

...................................             ...................................             ...................................
Signature of Guide              Signature of HOD              Signature of Principal

Name: [GUIDE NAME]              Name: [HOD NAME]              Name: [PRINCIPAL NAME]

External Viva
Name of the Examiners:                                Signature with Date:
1. ...................................                    ...................................
2. ...................................                    ...................................

***

ACKNOWLEDGEMENT

The satisfaction and euphoria that accompany the successful completion of any task would be incomplete without the mention of the people who made it possible, whose constant guidance and encouragement crowned our efforts with success.

I consider it a privilege to express my gratitude and respect to our Principal, [PRINCIPAL NAME], for providing the academic environment to proceed with this project.

I would like to express my sincere thanks to our Head of the Department, [HOD NAME], Department of Computer Science and Engineering, for his/her support and encouragement.

I express my deep sense of gratitude to my guide, [GUIDE NAME], [DESIGNATION], Department of Computer Science and Engineering, for his/her valuable guidance, suggestions, and constant encouragement throughout the course of this project work.

I am also thankful to all individual staff members of the Department of Computer Science and Engineering for their direct and indirect help.

Last but not least, I express my heartfelt thanks to my parents and friends for their moral support and best wishes.

[STUDENT NAME]
[USN PLACEHOLDER]

***

CONTENTS

Chapter No.   Title                                             Page No.

                ABSTRACT                                        i
1.              INTRODUCTION                                    1
                1.1 Background                                  1
                1.2 Project Scope                               2
2.              REQUIREMENTS                                    3
                2.1 Functional Requirements                     3
                2.2 Technical Requirements                      4
                2.3 System Requirements                         5
                2.4 Expected Outcomes                           6
3.              IMPLEMENTATION AND RESULTS                      7
                3.1 Architecture                                7
                3.2 Software Description                        7
                3.3 Module Implementation                       8
4.              OUTPUTS                                         12
5.              FUTURE ENHANCEMENTS                             14
6.              CONCLUSION                                      15
7.              ANNEXURE – CODING                               16
8.              REFERENCES                                      17

***

ABSTRACT

Operating Systems are the core software component of any computer system, managing hardware resources and providing services for computer programs. However, the theoretical concepts of Operating Systems such as process scheduling, synchronization, deadlock, and memory management are often abstract and difficult to visualize for students.

The objective of the project “Operating Systems Concept Simulator and Visualizer” is to bridge the gap between theoretical understanding and practical implementation. This project provides a web-based educational tool that simulates key OS algorithms and visualizes their execution step-by-step.

The system is implemented using React for the frontend user interface and Python (FastAPI) for the backend logic. It covers six major modules: CPU Scheduling, Process Synchronization, Deadlock Handling, Page Replacement, Disk Scheduling, and File Allocation. By using this simulator, users can input custom values and observe how the operating system manages resources, schedules processes, and handles files in real-time. This interactive approach significantly enhances the learning experience and provides a deeper insight into system behavior.

***

CHAPTER 1
INTRODUCTION

An Operating System (OS) is system software that manages computer hardware, software resources, and provides common services for computer programs. It is a fundamental subject in Computer Science engineering. Understanding how an OS works internally is crucial for developing efficient software and understanding system performance.

However, traditional methods of learning Operating Systems often rely heavily on textbooks and static diagrams. Students frequently face challenges in grasping dynamic concepts like how multiple processes compete for the CPU, how deadlocks are detected in real-time, or how disk heads move to satisfy read/write requests.

1.1 Background
In the current academic curriculum, students study algorithms for scheduling, memory management, and synchronization mathematically. While they can solve problems on paper, they often lack a visual understanding of the concurrent nature of these operations. Existing tools are either purely command-line based or focus on only one specific aspect of the OS. There is a need for a comprehensive, unified platform that brings together all major OS concepts under a single interface with graphical visualizations.

1.2 Project Scope
The “Operating Systems Concept Simulator and Visualizer” is an interactive web application designed for educational purposes. 

The scope of this project includes:
• Simulation of CPU Scheduling algorithms with Gantt charts.
• Visualization of Process Synchronization problems using semaphores.
• Demonstration of Deadlock Handling techniques including avoidance and detection.
• Simulation of Memory Management strategies specifically Page Replacement.
• Visualization of Disk Scheduling algorithms and head movement.
• Simulation of File Allocation methods and fragmentation analysis.

This project is focussed on high-level algorithmic simulation and does not implement a real operating system kernel or interact effectively with the host machine’s actual hardware. It is a tool for demonstration and learning.

***

CHAPTER 2
REQUIREMENTS

2.1 Functional Requirements
The system is divided into six main functional modules, each addressing a core concept of Operating Systems.

1. CPU Scheduling Module:
   This module allows users to define processes with arrival times, burst times, and priorities. It simulates algorithms like First-Come-First-Serve (FCFS), Shortest Job First (SJF), Priority Scheduling, and Round Robin. It calculates and displays Waiting Time and Turnaround Time for each process.

2. Process Synchronization Module:
   This module simulates classic synchronization problems such as the Producer-Consumer Problem, Readers-Writers Problem, and Dining Philosophers Problem. It visualizes the state of shared resources and semaphores to demonstrate how race conditions are avoided.

3. Deadlock Handling Module:
   This module addresses the issue of deadlocks. It implements Banker’s Algorithm for deadlock avoidance (checking safe sequences) and Resource Allocation Graph (RAG) algorithm for deadlock detection.

4. Page Replacement Module:
   This module demonstrates virtual memory management. It simulates page replacement algorithms like FIFO (First In First Out), LRU (Least Recently Used), and Optimal. Users provide a reference string and frame count to see page hits and misses.

5. Disk Scheduling Module:
   This module visualizes the optimization of disk I/O requests. It implements algorithms like FCFS, SSTF (Shortest Seek Time First), SCAN, and C-SCAN, showing the movement of the disk head across cylinders.

6. File Allocation Module:
   This module simulates how files are stored on disk blocks. It covers Contiguous, Linked, and Indexed allocation methods, highlighting issues like internal and external fragmentation.

2.2 Technical Requirements
To develop and run this application, the following software and hardware requirements are met.

Software Requirements:
• Operating System: Windows 10/11 or Linux.
• Programming Languages: Python (Backend), JavaScript (Frontend).
• Frameworks: FastAPI (for API services), React (for User Interface).
• Libraries: Pydantic, NumPy (for logic), Tailwind CSS (for styling).
• Tools: Visual Studio Code, Git.

Hardware Requirements:
• Processor: Intel Core i3 or equivalent and above.
• RAM: 4 GB or higher.
• Hard Disk: 10 GB free space.
• Input Device: Standard Keyboard and Mouse.
• Output Device: Standard Monitor.

2.3 System Requirements
The application is designed as a client-server architecture.
• The Backend server runs on Python and handles all algorithmic computations to ensure accuracy and performance.
• The Frontend runs in a web browser, communicating with the backend via REST APIs.
• The system requires a modern web browser (Chrome, Edge, or Firefox) to render the animations and charts correctly.

2.4 Expected Outcomes
• Students will be able to visualize the execution flow of complex OS algorithms.
• Users can compare different algorithms (e.g., FCFS vs SJF) to understand their efficiency.
• The project serves as a teaching aid in the classroom or lab environment.
• It provides a platform for experimenting with different input datasets without manual calculation errors.

***

CHAPTER 3
IMPLEMENTATION AND RESULTS

3.1 Architecture
The project follows a modular Client-Server architecture.
• The **Web Frontend** is the client side, developed using React. It is responsible for accepting user inputs (like process lists, resource matrices) and displaying the visual output (charts, graphs, animations).
• The **Application Server** is the backend, developed using Python FastAPI. It receives requests from the frontend, executes the specific OS algorithm logic, and returns the step-by-step results.

3.2 Software Description
• **React**: Used for building the user interface. It allows for creating reusable components and managing the state of the simulation dynamically.
• **FastAPI**: A modern, fast web framework for building APIs with Python. It is used to implement the core logic of the OS algorithms.
• **Axios**: Used to handle HTTP requests between the React frontend and the Python backend.

3.3 Module Implementation

1. CPU Scheduling: This implementation sorts and processes tasks based on the selected algorithm logic. For example, in SJF, processes are sorted by burst time. The backend creates a schedule timeline which the frontend renders as a Gantt chart.

2. Synchronization: We use a state-based approach to simulate concurrent processes. Variables representing "buffer size" or "chopsticks" are updated in steps, and these state changes are sent to the frontend to animate the components.

3. Deadlock: The Banker’s algorithm is implemented using matrix operations. The system checks if the requested resources can be granted by simulating allocation and verifying if the system remains in a safe state.

4. Page Replacement: The simulation maintains a queue or list representing memory frames. For each page reference, the logic checks for existence (hit) or brings the page in (miss), replacing a victim page if necessary based on the algorithm (e.g., replacing the oldest in FIFO).

5. Disk Scheduling: The requests are sorted based on the current head position and direction. The total seek count is calculated by summing the absolute distance between consecutive tracks.

6. File Allocation: The disk is modeled as an array of blocks. The logic attempts to find free blocks according to the strategy (Contiguous, Linked, or Indexed) and updates the disk map accordingly.

***

CHAPTER 4
OUTPUTS

The project successfully generates visual outputs for all simulated concepts.

1. **Scheduling Output**: Steps of process execution are shown on a timeline (Gantt Chart), and a table displays the calculated Average Waiting Time and Turnaround Time.

2. **Synchronization Output**: Visual elements (like a buffer or a dining table) change color or state to indicate actions like "Reading", "Writing", or "Eating". A log panel records the sequence of events.

3. **Deadlock Output**: For Banker's Algorithm, the system outputs the "Safe Sequence" (e.g., P1 -> P3 -> P2). For RAG, it highlights the cycle in the graph if a deadlock exists.

4. **Memory Output**: A grid represents memory frames. As the simulation proceeds, pages fill the frames. The final output includes the total number of Hits, Misses, and the Hit Ratio.

5. **Disk Output**: An animated disk head moves along a number line representing cylinders. The path taken by the head is drawn, and the Total Seek Length is displayed.

6. **File System Output**: A block map shows file placement. Colored blocks indicate which file occupies which sector. Fragmentation statistics (internal/external) are updated in real-time.

***

CHAPTER 5
FUTURE ENHANCEMENTS

The current system covers the fundamental concepts required for the undergraduate curriculum. However, there is scope for further improvement:

1. **User Accounts**: Implementing a login system to allow students to save their simulation history and results.
2. **Theory Section**: Adding a tutorial or theory tab for each module to explain the concept before simulation.
3. **Downloadable Reports**: Allowing users to export the simulation results and graphs as PDF files.
4. **Mobile Responsiveness**: Optimizing the complex visualizations for better viewing on mobile devices and tablets.
5. **Real-System Integration**: Enhancing the file system module to interact with a dummy virtual disk file for persistent storage simulation.

***

CHAPTER 6
CONCLUSION

The “Operating Systems Concept Simulator and Visualizer” project has been successfully designed and implemented. It addresses the educational challenge of visualizing abstract OS concepts. By providing immediate visual feedback and interactive controls, the application makes learning Schedule, Synchronization, Deadlock, Memory, Disk, and File concepts more engaging and effective.

The separation of backend logic and frontend visualization ensures that the algorithms are accurate while the user interface remains responsive. The project fulfills all the functional requirements laid out during the planning phase and serves as a robust tool for computer science students to experiment with Operating System behaviors.

***

SERVERAL ANNEXURE – CODING

(Note: The full source code for the Frontend components and Backend algorithms is attached in the soft copy submission due to the length of the code files.)

***

CHAPTER 8
REFERENCES

1.  Silberschatz, A., Galvin, P. B., & Gagne, G. "Operating System Concepts", 10th Edition, Wiley.
2.  Tanenbaum, A. S., & Bos, H. "Modern Operating Systems", 4th Edition, Pearson.
3.  Visvesvaraya Technological University (VTU) Syllabus for "Operating Systems" (Subject Code: 18CS43).
4.  React Documentation - https://reactjs.org/
5.  FastAPI Documentation - https://fastapi.tiangolo.com/
