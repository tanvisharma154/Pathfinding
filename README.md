# Dijkstra Algorithm Visualizer

## Project Description

This project is a **web-based visualization tool** for understanding the **Dijkstra Shortest Path Algorithm**.
Users can interactively select two nodes in a graph, and the system will compute and display the **shortest path along with total distance**.

It is designed to make graph algorithms easy to understand through **visual representation**.

## Features

1. Implementation of Dijkstra’s Algorithm
2. Interactive node selection
3. Displays shortest path and distance
4. Visual graph with weighted edges
5. Highlighted shortest path
6. Fast and responsive UI

## Tech Stack

  1.Frontend:HTML, CSS, JavaScript
  2.Core Logic:** JavaScript (Dijkstra Algorithm)
  3.Visualization:** DOM Manipulation

##  Project Structure
project-folder/
│
├── index.html
├── style.css
└── script.js


## How It Works

1. Nodes are placed on the screen using predefined coordinates.
2. Edges are drawn between nodes with weights.
3. User selects two nodes:

   * First → Start node
   * Second → End node
4. Dijkstra algorithm runs in the background.
5. Shortest path is:

   * Displayed as text
   * Highlighted visually on graph

## Algorithm Used

**Dijkstra’s Algorithm**

Steps:

1. Initialize all distances as infinity.
2. Set starting node distance = 0.
3. Visit nearest unvisited node.
4. Update distances of neighbors.
5. Repeat until destination reached.
6. Trace back path using previous nodes.

## How to Use

1. Open `index.html` in browser
2. Click on any node → select start
3. Click on another node → select end
4. View:

   * Shortest path
   * Total distance

##  Example

Input:
Start: A
End: E

Output:
Path: A → B → C → E
Distance: 8

##  Future Improvements

* 📍 Add dynamic graph input
* 📊 Add animation for algorithm steps
* 🌍 Integrate map-based real data
* 🎙️ Voice-based node selection
* 📱 Mobile responsiveness

## Author

Tanvi
CSE Student | Web Developer

## Conclusion

This project helps in understanding graph algorithms visually and can be extended to real-world applications like **navigation systems, delivery optimization, and network routing**.
