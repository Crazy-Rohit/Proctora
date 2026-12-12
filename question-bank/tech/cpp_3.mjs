// C & C++ : part 3 - C++ references, object lifetime, rule of three/five, RAII, smart pointers, move semantics, polymorphism
export default [
  ['easy', 'Reference initialisation rule', 'Which statement about a C++ reference (not a pointer) is correct?',
    ['It must be initialised when declared and cannot be rebound later', 'It can be null', 'It can be reassigned at any time to refer to a completely different object', 'It occupies no storage by definition'], 0, ['cpp', 'references']],

  ['easy', 'Assign through reference', 'After `int x = 1; int &r = x; r = 5;` what is the value of x?',
    ['5', '1', 'Undefined', 'The address of x'], 0, ['cpp', 'references']],

  ['easy', 'new versus malloc', 'What is a key difference between `new T` and `malloc(sizeof(T))` for a class type T?',
    ['new also runs the constructor of T', 'malloc runs the constructor but new does not', 'new allocates on the stack', 'malloc is type safe but new is not'], 0, ['cpp', 'memory', 'new']],

  ['easy', 'Constructor syntax', 'Which statement correctly describes a constructor of a class?',
    ['It has the same name as the class and no return type', 'It must return the new object', 'It has to be declared virtual', 'It is called only when the object is destroyed'], 0, ['cpp', 'constructors']],

  ['easy', 'Implicit default constructor', 'When does the compiler NOT provide an implicit default constructor for a class?',
    ['When the class declares any other constructor', 'When the class has data members', 'When the class has member functions', 'When the class is declared with the keyword struct'], 0, ['cpp', 'constructors']],

  ['easy', 'RAII definition', 'What does the RAII idiom mean in C++?',
    ['A resource is acquired in an object\'s constructor and released in its destructor', 'Resources are released only by a garbage collector', 'Resources are acquired lazily on first use', 'Every resource is wrapped in a reference-counted smart pointer with shared ownership'], 0, ['cpp', 'raii']],

  ['easy', 'unique_ptr copy', 'What happens when you try to copy a `std::unique_ptr` with `auto b = a;`?',
    ['It does not compile; unique_ptr can only be moved', 'It creates a second owner of the object', 'It deep-copies the pointed-to object', 'It compiles but a is set to null'], 0, ['cpp', 'smart-pointers', 'unique-ptr']],

  ['easy', 'Abstract class', 'What makes a C++ class abstract?',
    ['It has at least one pure virtual function', 'It has a private constructor', 'It is declared with the keyword abstract', 'It has no data members'], 0, ['cpp', 'virtual-functions', 'abstract-class']],

  ['easy', 'class versus struct', 'What is the default member access in a C++ `class` compared with a `struct`?',
    ['class is private, struct is public', 'class is public, struct is private', 'Both are private', 'Both are public'], 0, ['cpp', 'classes']],

  ['easy', 'this pointer', 'Inside a non-static member function, what does `this` point to?',
    ['The object on which the function was called', 'The first data member', 'The base class subobject only', 'The most recently created object of the class'], 0, ['cpp', 'classes']],

  ['easy', 'Basic virtual dispatch', 'What does this program print?',
    ['B', 'A', 'AB', 'Nothing'], 0, ['cpp', 'virtual-functions', 'polymorphism'],
    'struct A { virtual void f() { std::cout << "A"; } };\nstruct B : A { void f() override { std::cout << "B"; } };\n\nint main() {\n    B b;\n    A *p = &b;\n    p->f();\n}'],

  ['easy', 'new[] pairs with delete[]', 'Memory obtained with `int *p = new int[5];` must be released with which expression?',
    ['delete[] p;', 'delete p;', 'free(p);', 'delete p[5];'], 0, ['cpp', 'memory', 'new']],

  ['easy', 'Pass by value versus reference', 'What does this program print?',
    ['1 20', '10 20', '1 1', '10 10'], 0, ['cpp', 'references', 'functions'],
    'void f(int x) { x = 10; }\nvoid g(int &x) { x = 20; }\n\nint main() {\n    int n = 1;\n    f(n);\n    std::cout << n << " ";\n    g(n);\n    std::cout << n;\n}'],

  ['easy', 'shared_ptr use count', 'What does this program print?',
    ['2', '1', '3', '0'], 0, ['cpp', 'smart-pointers', 'shared-ptr'],
    'auto p = std::make_shared<int>(5);\nauto q = p;\n{\n    auto r = p;\n}\nstd::cout << p.use_count();'],

  ['easy', 'When destructors run', 'When is the destructor of a local (automatic) object called?',
    ['When the object goes out of scope', 'Only when delete is called', 'At program start-up', 'When the object is last used'], 0, ['cpp', 'destructors', 'lifetime']],

  ['easy', 'Static data member', 'What is true of a `static` data member of a class?',
    ['There is one copy shared by all instances', 'Each instance gets its own copy', 'It cannot be accessed outside the class', 'It is created each time a constructor runs'], 0, ['cpp', 'classes', 'static']],

  ['easy', 'override specifier', 'What does the `override` specifier on a member function do?',
    ['Makes compilation fail if it does not override a base virtual function', 'Makes the function virtual in the base class as well as in the derived class', 'Makes the function final', 'Hides the base function permanently'], 0, ['cpp', 'virtual-functions', 'override']],

  ['easy', 'const member function', 'What does declaring a member function `const` promise?',
    ['It does not modify the object\'s non-mutable members and can be called on const objects', 'It returns a const value', 'It can only be called once', 'It cannot call any other function'], 0, ['cpp', 'const', 'classes']],

  ['medium', 'Reference cannot be rebound', 'What does this program print?',
    ['2 2', '1 2', '2 10', '1 10'], 0, ['cpp', 'references'],
    'int a = 1, b = 2;\nint &r = a;\nr = b;\nb = 10;\nstd::cout << a << " " << r;'],

  ['medium', 'Const reference to temporary', 'What happens with `const std::string &s = make_name();` when make_name returns a std::string by value?',
    ['The temporary lives as long as the reference s', 'The temporary is destroyed immediately, so s dangles', 'It fails to compile', 'The string is copied again at each use'], 0, ['cpp', 'references', 'lifetime']],

  ['medium', 'new failure behaviour', 'How does a plain `new int[n]` report an allocation failure, compared with `malloc`?',
    ['It throws std::bad_alloc, whereas malloc returns NULL', 'It returns nullptr, like malloc', 'It silently terminates the program with exit code 0 instead of throwing', 'It returns a pointer to zero-length memory'], 0, ['cpp', 'memory', 'exceptions']],

  ['medium', 'Member initialisation order', 'In which order are the non-static data members of a class initialised in a constructor?',
    ['In the order of their declaration in the class', 'In the order they appear in the initialiser list', 'In alphabetical order of their names', 'In an unspecified order'], 0, ['cpp', 'constructors', 'initialization']],

  ['medium', 'Base and derived construction order', 'What does this program print?',
    ['BDdb', 'DBbd', 'BDbd', 'DBdb'], 0, ['cpp', 'constructors', 'destructors', 'inheritance'],
    'struct B { B() { std::cout << "B"; } ~B() { std::cout << "b"; } };\nstruct D : B { D() { std::cout << "D"; } ~D() { std::cout << "d"; } };\n\nint main() { D x; }'],

  ['medium', 'Destruction order of locals', 'What does this program print?',
    ['c1c2d2d1', 'c1c2d1d2', 'c2c1d1d2', 'c1d1c2d2'], 0, ['cpp', 'destructors', 'lifetime'],
    'struct T {\n    int n;\n    T(int n) : n(n) { std::cout << "c" << n; }\n    ~T() { std::cout << "d" << n; }\n};\n\nint main() {\n    T a(1);\n    T b(2);\n}'],

  ['medium', 'Copy construction versus assignment', 'What does this program print?',
    ['DCDA', 'DCCA', 'DDDA', 'DCDC'], 0, ['cpp', 'copy-constructor', 'assignment-operator'],
    'struct S {\n    S() { std::cout << "D"; }\n    S(const S &) { std::cout << "C"; }\n    S &operator=(const S &) { std::cout << "A"; return *this; }\n};\n\nint main() {\n    S a;\n    S b = a;\n    S c;\n    c = a;\n}'],

  ['medium', 'Rule of three', 'According to the rule of three, if a class needs a user-defined destructor, which other members does it most likely need?',
    ['A copy constructor and a copy assignment operator', 'A default constructor and a swap function', 'A virtual function and a static member', 'A move constructor and a template constructor'], 0, ['cpp', 'rule-of-three']],

  ['medium', 'Shallow copy double delete', 'A class owns an `int *data` allocated in its constructor and deleted in its destructor, but has no user-written copy operations. What goes wrong when an object is copied?',
    ['Both copies point to one block, and the second destructor deletes it again', 'The copy fails to compile', 'The data is deep-copied and nothing goes wrong', 'The block is leaked and is never deleted when the original object is destroyed'], 0, ['cpp', 'rule-of-three', 'memory']],

  ['medium', 'lock_guard and exceptions', 'Why is `std::lock_guard<std::mutex> g(m);` safer than manual `m.lock()` and `m.unlock()` calls?',
    ['The mutex is released by the destructor even if an exception is thrown', 'It makes the critical section run faster', 'It allows two threads to hold the mutex at once', 'It removes the need for a mutex'], 0, ['cpp', 'raii', 'exceptions', 'concurrency']],

  ['medium', 'weak_ptr purpose', 'What is the main role of `std::weak_ptr`?',
    ['To observe a shared_ptr-managed object without owning it', 'To own an object exclusively', 'To hold a raw pointer to stack memory and free it automatically', 'To make a shared_ptr thread-safe'], 0, ['cpp', 'smart-pointers', 'weak-ptr']],

  ['medium', 'unique_ptr release', 'What does `release()` do on a `std::unique_ptr`?',
    ['Gives up ownership and returns the raw pointer without deleting it', 'Deletes the object and sets the pointer to null', 'Transfers ownership to a shared_ptr', 'Decrements a reference count'], 0, ['cpp', 'smart-pointers', 'unique-ptr']],

  ['medium', 'What std::move does', 'What does `std::move(x)` actually do?',
    ['It casts x to an rvalue reference, enabling a move', 'It moves the data of x into a new object immediately', 'It copies x and clears the original', 'It allocates new storage for x'], 0, ['cpp', 'move-semantics']],

  ['medium', 'Moved-from object state', 'After `std::string t = std::move(s);` what is guaranteed about s?',
    ['It is valid but in an unspecified state', 'It is always an empty string, since moving clears the source', 'It is destroyed and unusable', 'It still holds its old value'], 0, ['cpp', 'move-semantics', 'strings']],

  ['medium', 'Non-virtual call through reference', 'What does this program print?',
    ['A', 'B', 'AB', 'It fails to compile'], 0, ['cpp', 'inheritance', 'virtual-functions'],
    'struct A { void f() { std::cout << "A"; } };\nstruct B : A { void f() { std::cout << "B"; } };\n\nint main() {\n    B b;\n    A &r = b;\n    r.f();\n}'],

  ['medium', 'Virtual destructor need', 'What can go wrong when a derived object is deleted through a base pointer whose class has a non-virtual destructor?',
    ['Undefined behaviour, typically the derived destructor is skipped', 'The base destructor is skipped but all is fine', 'The compiler inserts a virtual call automatically', 'Nothing; the right destructor is always chosen'], 0, ['cpp', 'destructors', 'virtual-functions', 'undefined-behaviour']],

  ['medium', 'Object slicing', 'What does this program print?',
    ['A', 'B', 'AB', 'It fails to compile'], 0, ['cpp', 'inheritance', 'slicing'],
    'struct A { virtual std::string n() const { return "A"; } };\nstruct B : A { std::string n() const override { return "B"; } };\n\nvoid show(A a) { std::cout << a.n(); }\n\nint main() {\n    B b;\n    show(b);\n}'],

  ['medium', 'explicit constructor', 'What does marking a single-argument constructor `explicit` prevent?',
    ['Implicit conversions from the argument type to the class type', 'Calling the constructor with direct initialisation such as T t(x)', 'Copying objects of the class', 'Inheriting from the class'], 0, ['cpp', 'constructors', 'explicit']],

  ['hard', 'Implicit moves and destructors', 'A class declares a user-provided destructor and no other special member functions. What is true of its implicit move operations?',
    ['They are not generated, so rvalues are copied instead', 'They are generated and work as usual', 'They are generated but deleted', 'They are generated and noexcept'], 0, ['cpp', 'rule-of-five', 'move-semantics']],

  ['hard', 'shared_ptr cycle', 'Two nodes hold `std::shared_ptr` members that point at each other, and no outside owner remains. What is the result?',
    ['Neither node is destroyed, so memory is leaked', 'Both nodes are destroyed in order', 'A runtime exception is thrown', 'The program is undefined at the moment of the last reset'], 0, ['cpp', 'smart-pointers', 'shared-ptr', 'memory-leak']],

  ['hard', 'Named rvalue reference', 'What does this program print?',
    ['LR', 'RR', 'LL', 'RL'], 0, ['cpp', 'move-semantics', 'rvalue-reference'],
    'void f(int &)  { std::cout << "L"; }\nvoid f(int &&) { std::cout << "R"; }\n\nvoid g(int &&x) {\n    f(x);\n    f(std::move(x));\n}\n\nint main() { g(5); }'],

  ['hard', 'Forwarding reference deduction', 'For `template <class T> void h(T &&x);` called as `h(n)` where n is a non-const lvalue `int`, how is T deduced?',
    ['T is int&, and x has type int&', 'T is int, and x has type int&&', 'T is int&&, and x has type int&&', 'The call does not compile'], 0, ['cpp', 'templates', 'move-semantics', 'perfect-forwarding']],

  ['hard', 'noexcept move constructor', 'Why should a move constructor of an element type be declared `noexcept` when it is stored in `std::vector`?',
    ['On reallocation vector moves elements only if the move cannot throw, else it copies', 'noexcept makes the move faster by itself', 'vector refuses to store any type whose move constructor is allowed to throw an exception', 'noexcept is required for the move to compile'], 0, ['cpp', 'move-semantics', 'noexcept', 'stl']],

  ['hard', 'Guaranteed copy elision', 'What does C++17 guarantee for `T t = T();` or `return T();` when T is a class type?',
    ['No copy or move constructor is needed, even if both are deleted', 'A copy constructor is always called once', 'A move constructor is always called once', 'The object is constructed twice and one is destroyed'], 0, ['cpp', 'copy-elision', 'cpp17']],

  ['hard', 'Virtual call in constructor', 'What does this program print?',
    ['A', 'B', 'AB', 'It is undefined behaviour'], 0, ['cpp', 'constructors', 'virtual-functions'],
    'struct A {\n    A() { f(); }\n    virtual void f() { std::cout << "A"; }\n};\nstruct B : A {\n    B() {}\n    void f() override { std::cout << "B"; }\n};\n\nint main() { B b; }'],

  ['hard', 'Default arguments are static', 'What does this program print?',
    ['B1', 'B2', 'A1', 'A2'], 0, ['cpp', 'virtual-functions', 'default-arguments'],
    'struct A { virtual void f(int x = 1) { std::cout << "A" << x; } };\nstruct B : A { void f(int x = 2) override { std::cout << "B" << x; } };\n\nint main() {\n    B b;\n    A *p = &b;\n    p->f();\n}'],

  ['hard', 'Diamond inheritance', 'Classes B and C both derive from A, and D derives from B and C. What is true when no virtual inheritance is used?',
    ['D contains two A subobjects, and unqualified access to A members is ambiguous', 'D contains a single shared A subobject', 'The code fails to compile at the class definition of D, before any member is used', 'A is constructed only once automatically'], 0, ['cpp', 'inheritance', 'multiple-inheritance']],

  ['hard', 'mutable members', 'What does the `mutable` keyword allow on a data member?',
    ['Modification even inside a const member function', 'Modification of const objects by anyone', 'Sharing between threads without locks', 'Skipping initialisation'], 0, ['cpp', 'const', 'classes']],

  ['hard', 'Placement new', 'What does `new (buf) T(args)` do?',
    ['Constructs a T inside already available storage without allocating memory', 'Allocates buf on the heap and constructs T', 'Allocates and zero-fills memory for T', 'Constructs T on the stack first and then copies the finished object into buf'], 0, ['cpp', 'memory', 'new', 'placement-new']],

  ['hard', 'dynamic_cast to pointer', 'What does `dynamic_cast<D*>(basePtr)` return when basePtr points to an object that is not a D?',
    ['nullptr, provided the base class is polymorphic', 'It throws std::bad_cast', 'A pointer to garbage memory', 'It never compiles'], 0, ['cpp', 'casts', 'dynamic-cast', 'rtti']],

  ['medium', 'vtable mechanism', 'How do most C++ implementations dispatch calls to virtual functions?',
    ['Each polymorphic object holds a pointer to a per-class table of function pointers', 'Each call performs a string comparison on the class name', 'The compiler copies the function into each object', 'Calls are resolved by the linker only'], 0, ['cpp', 'virtual-functions', 'vtable']],

  ['medium', 'Deleted functions', 'What does declaring `Widget(const Widget &) = delete;` do?',
    ['Makes any attempt to copy a Widget a compile-time error', 'Deletes the Widget class', 'Allows copying only from inside member functions of the class', 'Makes copying cheaper'], 0, ['cpp', 'constructors', 'delete']],
];
