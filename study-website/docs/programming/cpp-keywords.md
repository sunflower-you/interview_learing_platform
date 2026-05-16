# C++ 重要关键字详解

## static 关键字

### 静态局部变量

```cpp
void counter() {
    static int count = 0;  // 只初始化一次，函数调用间保持状态
    count++;
    std::cout << "Count: " << count << std::endl;
}

int main() {
    counter();  // Count: 1
    counter();  // Count: 2
    counter();  // Count: 3
}
```

### 静态成员变量

```cpp
class Config {
public:
    static int version;           // 类内声明
    static const int max_size = 100;  // 常量静态成员可直接初始化

    // 静态成员函数
    static int getVersion() {
        return version;
    }
private:
    static int instance_count;  // 私有静态成员
};

int Config::version = 1;  // 类外定义和初始化

int main() {
    std::cout << Config::version << std::endl;  // 1
    std::cout << Config::getVersion() << std::endl;  // 1
}
```

### 静态成员函数

```cpp
class Utils {
public:
    // 静态成员函数不能访问this指针
    static int getCount() {
        return instance_count;  // 只能访问静态成员
    }

    // 不能被声明为virtual
    // 不能有const限定符
private:
    static int instance_count;
};
```

---

## virtual / override / final

### virtual - 虚函数

```cpp
class Base {
public:
    // 虚函数允许子类重写
    virtual void func() {
        std::cout << "Base::func()" << std::endl;
    }

    // 纯虚函数 - 抽象类
    virtual void pureVirtual() = 0;

    virtual ~Base() {}  // 虚析构函数
};

class Derived : public Base {
public:
    // 重写父类虚函数
    void func() override {
        std::cout << "Derived::func()" << std::endl;
    }

    // 必须实现纯虚函数
    void pureVirtual() override {}
};
```

### override - 显式重写

```cpp
class Base {
public:
    virtual void process(int) {}
    virtual void process(double) {}  // 重载
};

class Derived : public Base {
public:
    void process(int) override {}  // 正确重写

    // void process(float) override {}  // 错误：没有基类签名的虚函数

    void process(double) override {}  // 正确重写
};
```

### final - 禁止继承和重写

```cpp
// 禁止类被继承
class FinalClass final : public Base {
    // ...
};

// 禁止函数被重写
class Base {
public:
    virtual void method() final {}
};

class Derived : public Base {
    // void method() override {}  // 错误：不能重写final函数
};
```

---

## delete 和 noexcept

### delete - 禁用函数

```cpp
class Resource {
public:
    // 禁止拷贝构造
    Resource(const Resource&) = delete;

    // 禁止拷贝赋值
    Resource& operator=(const Resource&) = delete;

    // 允许移动构造
    Resource(Resource&&) noexcept = default;

    // 允许移动赋值
    Resource& operator=(Resource&&) noexcept = default;

    // 禁止特定参数类型的重载
    void process(int) {}
    void process(double) = delete;

    ~Resource() noexcept {}  // 明确不抛异常
};
```

### noexcept - 异常规范

```cpp
// 明确函数不抛异常
void process() noexcept {
    // 编译器可以做出更多优化
}

// noexcept 表达式
template<typename T>
void move(T& dest, T& src) noexcept(noexcept(T(std::move(src)))) {
    dest = std::move(src);
}

// 条件noexcept
class Buffer {
public:
    void swap(Buffer& other) noexcept {
        // 只有内部操作不抛异常时才为true
    }
};

static_assert(noexcept(Buffer().swap(Buffer())), "swap should be noexcept");
```

---

## constexpr 和 if constexpr

### constexpr - 编译期计算

```cpp
// 编译期常量
constexpr int MAX_SIZE = 100;

// 编译期函数
constexpr int fib(int n) {
    return n <= 1 ? n : fib(n-1) + fib(n-2);
}

// 编译期计算
constexpr int result = fib(10);  // 55，在编译期得出

// constexpr 变量
constexpr auto size = 100;
constexpr std::array<int, size> arr = {1, 2, 3};
```

### if constexpr - 编译期分支

```cpp
template<typename T>
void process(T value) {
    // 编译期消除分支
    if constexpr (std::is_integral_v<T>) {
        // 整数类型处理
        auto sum = value + 1;
    } else if constexpr (std::is_floating_point_v<T>) {
        // 浮点类型处理
        auto sum = value + 1.0;
    } else {
        // 其他类型
        static_assert(false, "Unsupported type");
    }
}

// 实际使用
process(42);      // 选择整数分支
process(3.14);    // 选择浮点分支
```

---

## 总结对比表

| 关键字 | 作用 | 使用场景 |
|--------|------|----------|
| static | 静态存储期 | 跨函数保持状态、类成员共享 |
| virtual | 虚函数 | 多态、运行时绑定 |
| override | 显式重写 | 避免意外重写 |
| final | 禁止继承/重写 | API设计、性能优化 |
| delete | 禁用函数 | 禁止拷贝、移动 |
| noexcept | 异常规范 | 明确不抛异常、优化 |
| constexpr | 编译期计算 | 常量、模板元编程 |
| if constexpr | 编译期分支 | 模板元编程 |
