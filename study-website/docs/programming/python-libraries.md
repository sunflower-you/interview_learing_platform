# Python 重要库

## collections - 容器数据类型

```python
from collections import defaultdict, Counter, OrderedDict, deque, namedtuple

# defaultdict - 默认值的字典
word_count = defaultdict(int)
text = "apple banana apple cherry apple banana"
for word in text.split():
    word_count[word] += 1
# defaultdict(<class 'int'>, {'apple': 3, 'banana': 2, 'cherry': 1})

# Counter - 计数器
counter = Counter("abracadabra")
# Counter({'a': 5, 'b': 2, 'r': 2, 'c': 1, 'd': 1})
counter.most_common(3)  # [('a', 5), ('b', 2), ('r', 2)]

# namedtuple - 命名元组
Point = namedtuple('Point', ['x', 'y'])
p = Point(10, 20)
print(p.x, p.y)  # 10 20
print(p._fields)  # ('x', 'y')

# deque - 双端队列
dq = deque([1, 2, 3])
dq.appendleft(0)    # [0, 1, 2, 3]
dq.extend([4, 5])  # [0, 1, 2, 3, 4, 5]
dq.popleft()       # [1, 2, 3, 4, 5]
```

---

## dataclasses - 数据类

```python
from dataclasses import dataclass, field
from typing import List

@dataclass
class Person:
    name: str
    age: int
    email: str = "unknown@example.com"  # 默认值
    tags: List[str] = field(default_factory=list)  # 可变默认值

    def __post_init__(self):
        """验证"""
        if self.age < 0:
            raise ValueError("Age cannot be negative")

# 使用
p = Person("Alice", 30)
p.tags.append("developer")
print(p)  # Person(name='Alice', age=30, email='unknown@example.com', tags=[])
```

---

## typing - 类型提示

```python
from typing import List, Dict, Set, Tuple, Optional, Union, Callable, TypeVar, Generic

# 基本类型
def process(items: List[int]) -> Dict[str, int]:
    return {"sum": sum(items)}

# Optional - 可能有值
def find_user(user_id: int) -> Optional[str]:
    if user_id > 0:
        return f"User{user_id}"
    return None

# Union - 联合类型
def process(value: Union[int, str]) -> str:
    return str(value)

# Callable - 可调用类型
Callback = Callable[[int, str], bool]
def register_callback(cb: Callback):
    cb(42, "hello")

# TypeVar - 泛型
T = TypeVar('T')
def first(items: List[T]) -> Optional[T]:
    return items[0] if items else None

# Generic - 泛型类
class Container(Generic[T]):
    def __init__(self, value: T):
        self.value = value
```

---

## itertools - 迭代器工具

```python
from itertools import count, cycle, repeat, islice, chain, combinations, permutations, product

# 无限迭代器
for i in islice(count(10), 5):  # 10, 11, 12, 13, 14
    print(i)

# cycle - 循环
for i, c in enumerate(islice(cycle("ABC"), 7)):  # A B C A B C A
    print(c)

# repeat - 重复
list(repeat(5, 3))  # [5, 5, 5]

# chain - 链接
list(chain([1, 2], [3, 4], [5]))  # [1, 2, 3, 4, 5]

# combinations - 组合
list(combinations("ABC", 2))  # [('A', 'B'), ('A', 'C'), ('B', 'C')]

# permutations - 排列
list(permutations("ABC", 2))  # [('A', 'B'), ('A', 'C'), ('B', 'A'), ...]

# product - 笛卡尔积
list(product([1, 2], [3, 4]))  # [(1, 3), (1, 4), (2, 3), (2, 4)]
```

---

## functools - 函数式编程工具

```python
from functools import reduce, lru_cache, partial, cmp_to_key

# reduce - 聚合
result = reduce(lambda x, y: x + y, [1, 2, 3, 4], 0)  # 10

# lru_cache - 缓存
@lru_cache(maxsize=128)
def fib(n: int) -> int:
    if n < 2:
        return n
    return fib(n-1) + fib(n-2)

# partial - 部分应用
def power(base: int, exp: int) -> int:
    return base ** exp

square = partial(power, exp=2)
cube = partial(power, exp=3)
print(square(5))  # 25
print(cube(5))    # 125
```

---

## pathlib - 路径操作

```python
from pathlib import Path

p = Path("/home/user/project")

# 路径拼接
src = p / "src" / "main.py"

# 路径信息
print(p.name)      # project
print(p.stem)      # project
print(p.suffix)    # (空)
print(p.exists())  # True/False
print(p.is_dir())  # True/False
print(p.is_file()) # True/False

# 遍历
for py_file in Path(".").glob("**/*.py"):
    print(py_file)

# 读写文件
p.write_text("content")
content = p.read_text()
```

---

## 常用第三方库

### pytest - 测试框架

```python
import pytest

def test_addition():
    assert 1 + 1 == 2

@pytest.fixture
def sample_data():
    return [1, 2, 3]

def test_sum(sample_data):
    assert sum(sample_data) == 6
```

### argparse - 命令行参数

```python
import argparse

parser = argparse.ArgumentParser(description='My Tool')
parser.add_argument('--input', '-i', required=True)
parser.add_argument('--output', '-o', default='output.txt')
parser.add_argument('--verbose', '-v', action='store_true')
parser.add_argument('--level', type=int, default=1, choices=[1, 2, 3])
args = parser.parse_args()
```

### logging - 日志

```python
import logging

logging.basicConfig(
    level=logging.DEBUG,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)
logger.info("Starting process")
```

### pydantic - 数据验证

```python
from pydantic import BaseModel, Field, validator

class User(BaseModel):
    name: str = Field(min_length=1, max_length=50)
    age: int = Field(gt=0, lt=150)
    email: str
    hobby: Optional[List[str]] = None

    @validator('email')
    def email_must_contain_at(cls, v):
        if '@' not in v:
            raise ValueError('Invalid email')
        return v

user = User(name="Alice", age=30, email="alice@example.com")
```
