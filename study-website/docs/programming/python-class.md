# Python 类与对象

## 类的定义与实例化

```python
class Person:
    """人物类"""
    species = "Homo sapiens"  # 类属性

    def __init__(self, name: str, age: int):
        """初始化方法"""
        self.name = name      # 实例属性
        self.age = age
        self._private = "private"   # 约定私有
        self.__mangled = "mangled"  # 名称修饰

    def greet(self) -> str:
        """实例方法"""
        return f"Hello, I'm {self.name}"

    @staticmethod
    def create_child(name: str) -> 'Person':
        """静态方法 - 不访问实例或类"""
        return Person(name, 0)

    @classmethod
    def create_anonymous(cls) -> 'Person':
        """类方法 - 访问类属性"""
        return cls("Anonymous", 0)

    @property
    def is_adult(self) -> bool:
        """属性 - 像访问字段一样"""
        return self.age >= 18

    def __str__(self) -> str:
        return f"Person({self.name}, {self.age})"

    def __repr__(self) -> str:
        return f"Person(name={self.name!r}, age={self.age})"


# 使用
p = Person("Alice", 25)
print(p.greet())           # Hello, I'm Alice
print(p.is_adult)          # True
print(p.create_child("Bob"))  # Person(Bob, 0)
```

---

## 继承与多态

```python
class Person:
    def __init__(self, name: str):
        self.name = name

    def greet(self) -> str:
        return f"Hello, I'm {self.name}"


class Student(Person):
    def __init__(self, name: str, grade: str):
        super().__init__(name)  # 调用父类
        self.grade = grade

    def greet(self) -> str:  # 重写
        return f"Hello, I'm {self.name}, a {self.grade} student"


class Teacher(Person):
    def __init__(self, name: str, subject: str):
        super().__init__(name)
        self.subject = subject

    def greet(self) -> str:
        return f"Hello, I'm {self.subject} teacher {self.name}"


# 多态
def introduce(person: Person) -> str:
    return person.greet()


student = Student("Alice", "10th")
teacher = Teacher("Bob", "Math")
print(introduce(student))  # Hello, I'm Alice, a 10th student
print(introduce(teacher))  # Hello, I'm Math teacher Bob
```

---

## Python 运算符重载

```python
from functools import total_ordering

@total_ordering
class Vector:
    def __init__(self, x: float, y: float):
        self.x = x
        self.y = y

    # 算术运算符
    def __add__(self, other: 'Vector') -> 'Vector':
        return Vector(self.x + other.x, self.y + other.y)

    def __sub__(self, other: 'Vector') -> 'Vector':
        return Vector(self.x - other.x, self.y - other.y)

    def __mul__(self, scalar: float) -> 'Vector':
        return Vector(self.x * scalar, self.y * scalar)

    def __rmul__(self, scalar: float) -> 'Vector':
        return self.__mul__(scalar)

    def __neg__(self) -> 'Vector':
        return Vector(-self.x, -self.y)

    # 比较运算符（配合@total_ordering）
    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Vector):
            return NotImplemented
        return self.x == other.x and self.y == other.y

    def __lt__(self, other: 'Vector') -> bool:
        if not isinstance(other, Vector):
            return NotImplemented
        return (self.x**2 + self.y**2) < (other.x**2 + other.y**2)

    # 其他特殊方法
    def __len__(self) -> int:
        return 2

    def __call__(self) -> str:
        return f"Vector({self.x}, {self.y})"

    def __repr__(self) -> str:
        return f"Vector({self.x}, {self.y})"


# 使用
v1 = Vector(1, 2)
v2 = Vector(3, 4)
print(v1 + v2)    # Vector(4, 6)
print(v1 * 3)     # Vector(3, 6)
print(3 * v1)     # Vector(3, 6)
print(-v1)        # Vector(-1, -2)
print(v1())       # Vector(1, 2)
print(v1 < v2)    # True
```

---

## 特殊方法（双下划线方法）

```python
class MyClass:
    def __init__(self, value: int):
        self.value = value

    # 字符串表示
    def __str__(self) -> str:
        return f"MyClass({self.value})"

    def __repr__(self) -> str:
        return f"MyClass(value={self.value})"

    # 容器方法
    def __len__(self) -> int:
        return self.value

    def __getitem__(self, key: int) -> int:
        return key * self.value

    def __setitem__(self, key: int, val: int):
        print(f"Setting item {key} to {val}")

    # 可迭代
    def __iter__(self):
        return iter(range(self.value))

    # 上下文管理器
    def __enter__(self):
        print("Entering context")
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        print("Exiting context")
        return False

    # 属性访问
    def __getattr__(self, name: str):
        return f"Attribute {name} not found"

    def __setattr__(self, name: str, value):
        print(f"Setting {name} = {value}")
        super().__setattr__(name, value)


# 使用
obj = MyClass(5)
print(str(obj))      # MyClass(5)
print(repr(obj))     # MyClass(value=5)
print(len(obj))      # 5
print(obj[2])        # 10

for i in obj:
    print(i)         # 0,1,2,3,4

with obj as o:
    print("Inside")  # Entering context / Inside / Exiting context
```

---

## 装饰器详解

### 函数装饰器

```python
import functools
import time

def timer(func):
    """计时装饰器"""
    @functools.wraps(func)  # 保留原函数元数据
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.time()-start:.4f}s")
        return result
    return wrapper

def retry(max_attempts: int = 3, delay: float = 1.0):
    """带参数的装饰器"""
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for attempt in range(max_attempts):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    if attempt == max_attempts - 1:
                        raise
                    print(f"Attempt {attempt+1} failed: {e}")
                    time.sleep(delay)
        return wrapper
    return decorator

@timer
def slow_function():
    time.sleep(1)

@retry(max_attempts=5, delay=2)
def unreliable_api():
    pass
```

### 类装饰器

```python
def singleton(cls):
    """单例模式装饰器"""
    instances = {}
    def get_instance(*args, **kwargs):
        if cls not in instances:
            instances[cls] = cls(*args, **kwargs)
        return instances[cls]
    return get_instance

@singleton
class Database:
    pass
```

### 类方法装饰器

```python
class MyClass:
    @classmethod
    def class_method(cls):
        """类方法 - 第一个参数是类本身"""
        pass

    @staticmethod
    def static_method():
        """静态方法 - 无隐式参数"""
        pass

    @property
    def my_property(self):
        """属性方法"""
        return self._value

    @my_property.setter
    def my_property(self, value):
        self._value = value
```
