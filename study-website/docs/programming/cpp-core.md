# C++ 核心技能

## Move 语义详解

### 移动构造函数

```cpp
class Buffer {
public:
    Buffer(size_t size) : data_(new char[size]), size_(size) {
        std::cout << "Constructor\n";
    }

    // 移动构造函数
    Buffer(Buffer&& other) noexcept : data_(other.data_), size_(other.size_) {
        std::cout << "Move Constructor\n";
        // 转移所有权，原对象置空
        other.data_ = nullptr;
        other.size_ = 0;
    }

    // 移动赋值运算符
    Buffer& operator=(Buffer&& other) noexcept {
        std::cout << "Move Assignment\n";
        if (this != &other) {
            delete[] data_;
            data_ = other.data_;
            size_ = other.size_;
            other.data_ = nullptr;
            other.size_ = 0;
        }
        return *this;
    }

    ~Buffer() { delete[] data_; }

private:
    char* data_;
    size_t size_;
};

Buffer createBuffer() {
    return Buffer(100);  // 返回临时对象，触发移动
}

int main() {
    Buffer b1(100);           // 调用构造函数
    Buffer b2 = b1;           // 调用拷贝构造
    Buffer b3 = std::move(b1); // 调用移动构造，b1变为空

    Buffer b4 = createBuffer();  // 移动构造（可能被优化）
    b4 = Buffer(200);             // 移动赋值
}
```

### 完美转发

```cpp
template<typename T>
void wrapper(T&& arg) {
    // 保持参数的值类别（lvalue/rvalue）
    process(std::forward<T>(arg));
}

void process(std::string&) { std::cout << "lvalue\n"; }
void process(std::string&&) { std::cout << "rvalue\n"; }

int main() {
    std::string s = "hello";
    wrapper(s);           // 调用 process(std::string&)
    wrapper(std::string("world"));  // 调用 process(std::string&&)
}
```

---

## std::function 和 回调函数

### 基本用法

```cpp
#include <functional>

// 函数指针
std::function<int(int, int)> add_func = [](int a, int b) {
    return a + b;
};

// 绑定成员函数
class Calculator {
public:
    int multiply(int a, int b) { return a * b; }
};

Calculator calc;
auto mem_func = std::bind(&Calculator::multiply, &calc,
                          std::placeholders::_1,
                          std::placeholders::_2);
mem_func(3, 4);  // 12

// Lambda
std::function<void(int)> callback = [](int value) {
    std::cout << "Value: " << value << std::endl;
};
```

### 事件系统示例

```cpp
class EventManager {
public:
    using Callback = std::function<void(int)>;

    void registerCallback(const std::string& event, Callback cb) {
        callbacks_[event].push_back(cb);
    }

    void trigger(const std::string& event, int value) {
        if (callbacks_.count(event)) {
            for (auto& cb : callbacks_[event]) {
                cb(value);
            }
        }
    }

private:
    std::unordered_map<std::string, std::vector<Callback>> callbacks_;
};

// 使用
int main() {
    EventManager em;

    em.registerCallback("click", [](int id) {
        std::cout << "Clicked: " << id << std::endl;
    });

    em.registerCallback("click", [](int id) {
        std::cout << "Handler 2: " << id << std::endl;
    });

    em.trigger("click", 100);
}
```

---

## C++ 重载详解

### 运算符重载

```cpp
class Complex {
public:
    double real, imag;

    Complex(double r = 0, double i = 0) : real(r), imag(i) {}

    // 成员运算符
    Complex operator+(const Complex& other) const {
        return Complex(real + other.real, imag + other.imag);
    }

    Complex operator-(const Complex& other) const {
        return Complex(real - other.real, imag - other.imag);
    }

    Complex operator*(const Complex& other) const {
        return Complex(
            real * other.real - imag * other.imag,
            real * other.imag + imag * other.real
        );
    }

    // 友元运算符（支持交换律）
    friend Complex operator/(const Complex& a, const Complex& b);

    // 下标运算符
    double& operator[](int idx) {
        return idx == 0 ? real : imag;
    }

    const double& operator[](int idx) const {
        return idx == 0 ? real : imag;
    }

    // 类型转换运算符
    operator double() const {
        return std::sqrt(real * real + imag * imag);
    }

    // 函数调用运算符
    Complex operator()() const {
        return Complex(-real, -imag);
    }
};

Complex operator/(const Complex& a, const Complex& b) {
    double denom = b.real * b.real + b.imag * b.imag;
    return Complex(
        (a.real * b.real + a.imag * b.imag) / denom,
        (a.imag * b.real - a.real * b.imag) / denom
    );
}
```

### 函数重载

```cpp
// 根据参数类型重载
void print(int i) { std::cout << "int: " << i << std::endl; }
void print(double d) { std::cout << "double: " << d << std::endl; }
void print(const std::string& s) { std::cout << "string: " << s << std::endl; }
void print(const char* c) { std::cout << "cstring: " << c << std::endl; }

// 模板重载
template<typename T>
T max(T a, T b) { return a > b ? a : b; }

// 模板特化
template<>
const char* max<const char*>(const char* a, const char* b) {
    return std::strcmp(a, b) > 0 ? a : b;
}
```

---

## 智能指针详解

### unique_ptr

```cpp
#include <memory>

// 创建
std::unique_ptr<int> p1 = std::make_unique<int>(42);
std::unique_ptr<int[]> p2 = std::make_unique<int[]>(10);

// 自定义删除器
auto deleter = [](FILE* f) { fclose(f); };
std::unique_ptr<FILE, decltype(deleter)> fp(
    fopen("test.txt", "w"), deleter
);

// 释放
p1.release();  // 释放所有权，不删除

// 转移
std::unique_ptr<int> p3 = std::move(p1);
```

### shared_ptr

```cpp
// 创建
std::shared_ptr<int> sp1 = std::make_shared<int>(100);
std::shared_ptr<int[]> sp2 = std::make_shared<int[]>(10);

// 引用计数
std::shared_ptr<int> sp2 = sp1;  // count = 2
sp1.reset();  // count = 1

// 自定义删除器
std::shared_ptr<int> sp3(
    new int[10],
    std::default_delete<int[]>()
);

// weak_ptr - 解决循环引用
class Node {
public:
    std::shared_ptr<Node> next;
    std::weak_ptr<Node> prev;  // 使用weak_ptr
};
```
