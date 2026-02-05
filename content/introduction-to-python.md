# Introduction To Python

This lesson introduces Python as a high-level, readable language used across areas like automation, data science, web development, and more. We will focus on the basics needed to start writing useful programs quickly.

---

## 1) Introduction To Python

**What is Python?**

Python is a high-level, general-purpose programming language known for its clean, readable syntax and strong library ecosystem. It's commonly used for automation, data analysis, web applications, and AI/ML. Python emphasizes code readability with significant indentation and a minimal syntax that lets you express ideas quickly.

**Why learn Python?**

- Simple, readable syntax that is beginner-friendly
- Broad ecosystem of libraries and frameworks
- Cross-platform support on Windows, macOS, and Linux
- Strong community and excellent documentation

**How Python runs**

Python is an interpreted language: you run your code with the Python interpreter, which executes statements line by line. This makes it great for quick experiments and scripting.

**Quick example**

```python
print("Hello, Python!")
```

---

## 2) General Functions

Python ships with many built-in functions for everyday tasks like printing output, getting lengths, and iterating.

**Common built-ins**

- `print()` for output
- `len()` to get the length of a string, list, or dictionary
- `range()` to generate a sequence of numbers
- `type()` to inspect the type of a value
- `input()` to read user input from the terminal

**Example**

```python
name = "techlearn"
items = [1, 2, 3, 4]

print(name)
print(len(name))
print(len(items))
```

---

## 3) Operators

Operators let you perform calculations and comparisons. Python supports arithmetic, comparison, and logical operators, as well as assignment operators and membership operators (`in`, `not in`).

**Examples**

```python
a = 10
b = 3

print(a + b)   # 13
print(a / b)   # 3.333...
print(a > b)   # True
print(a == b)  # False
```

---

## 4) Control Statements

Control flow lets you make decisions and repeat actions. The most common statements are `if`, `elif`, `else`, and loops. Indentation is required and defines the block of code that belongs to each branch.

**Example**

```python
score = 82

if score >= 90:
    print("A")
elif score >= 80:
    print("B")
else:
    print("C")
```

---

## 5) Data Types and Methods

Python has several built-in data types such as strings, lists, tuples, sets, and dictionaries. Each type has useful methods. Knowing when to use each type (ordered vs unordered, mutable vs immutable) helps you write clearer code.

**Examples**

```python
text = "python"
numbers = [1, 2, 3]
mapping = {"level": "beginner", "duration": "2h"}

print(text.upper())
numbers.append(4)
print(mapping.get("level"))
```

---

## 6) Types of Loops

Python mainly uses `for` loops for iteration and `while` loops for condition-based repetition. `for` loops work with iterables like lists, strings, and ranges, while `while` loops run until a condition becomes false.

**Examples**

```python
for i in range(3):
    print(i)

count = 3
while count > 0:
    print("count:", count)
    count -= 1
```

---

## 7) Functions

Functions help organize code and make it reusable. You can define parameters, return values, and document what the function does with a docstring.

**Example**

```python
def add(a, b):
    return a + b

print(add(5, 7))
```

---

## 8) Class and Constructor

Object-oriented programming in Python uses classes as blueprints for objects, and constructors (`__init__`) to initialize them. Attributes store data on the object, and methods define behavior.

**Example**

```python
class Course:
    def __init__(self, title, level):
        self.title = title
        self.level = level

python_course = Course("Intro to Python", "beginner")
print(python_course.title, python_course.level)
```

---

## 9) OOP's - Inheritance

Inheritance lets a child class reuse and extend a parent class’s behavior. This is useful for shared functionality across related types while still allowing customization.

**Example**

```python
class Animal:
    def speak(self):
        return "..."

class Dog(Animal):
    def speak(self):
        return "bark"

print(Dog().speak())
```

---

## 10) OOP's - Polymorphism

Polymorphism means the same operation can behave differently depending on the object type. In Python, this often appears as “duck typing”: if an object implements the required method, it can be used.

**Example**

```python
class Pen:
    def use(self):
        return "Writing"

class Eraser:
    def use(self):
        return "Erasing"

def perform_task(tool):
    print(tool.use())

perform_task(Pen())
perform_task(Eraser())
```

---

## 11) Multitasking

Python supports multitasking with threads and processes, allowing different tasks to run concurrently depending on the workload. Threads are good for I/O-bound tasks, while processes can help with CPU-bound work by running in separate memory spaces.

**Threading example**

```python
import threading

def task(name):
    print("Task:", name)

t1 = threading.Thread(target=task, args=("A",))
t2 = threading.Thread(target=task, args=("B",))

t1.start()
t2.start()

t1.join()
t2.join()
```
