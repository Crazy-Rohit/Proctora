// C & C++ : part 4 - templates, STL containers and iterators, operator overloading, exceptions, lambdas, auto, namespaces
export default [
  ['easy', 'Function template purpose', 'What does a C++ function template let you do?',
    ['Write one function definition that the compiler instantiates for different types', 'Choose the function to call at run time by type name', 'Avoid type checking for the arguments', 'Load a function from a shared library'], 0, ['cpp', 'templates']],

  ['easy', 'map versus unordered_map', 'How do `std::map` and `std::unordered_map` differ in typical implementations?',
    ['map keeps keys sorted with O(log n) operations; unordered_map is hash-based, average O(1)', 'map is hash-based with average O(1) operations; unordered_map keeps its keys sorted in order', 'map allows duplicate keys; unordered_map does not', 'They are identical apart from the header name'], 0, ['cpp', 'stl', 'map', 'complexity']],

  ['easy', 'std::set contents', 'What does this program print?',
    ['1233', '3123', '312', '1232'], 0, ['cpp', 'stl', 'set'],
    'std::set<int> s{3, 1, 3, 2};\nfor (int x : s) std::cout << x;\nstd::cout << s.size();'],

  ['easy', 'vector push_back cost', 'What is the amortised time complexity of `push_back` on a `std::vector`?',
    ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], 0, ['cpp', 'stl', 'vector', 'complexity']],

  ['easy', 'map operator[] inserts', 'What does this program print?',
    ['110', '100', '010', '111'], 0, ['cpp', 'stl', 'map'],
    'std::map<std::string, int> m;\nm["a"];\nstd::cout << m.size() << m.count("a") << m.count("b");'],

  ['easy', 'Range-for copy versus reference', 'What does this program print?',
    ['234', '123', '246', '135'], 0, ['cpp', 'stl', 'range-for', 'references'],
    'std::vector<int> v{1, 2, 3};\nfor (auto x : v) x *= 2;\nfor (auto &y : v) y += 1;\nfor (int z : v) std::cout << z;'],

  ['easy', 'Lambda capture modes', 'What does this program print?',
    ['15', '11', '55', '51'], 0, ['cpp', 'lambdas', 'capture'],
    'int x = 1;\nauto f = [x]() { return x; };\nauto g = [&x]() { return x; };\nx = 5;\nint a = f();\nint b = g();\nstd::cout << a << b;'],

  ['easy', 'Sort with lambda', 'What does this program print?',
    ['321', '123', '213', '312'], 0, ['cpp', 'lambdas', 'stl', 'sort'],
    'std::vector<int> v{3, 1, 2};\nstd::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });\nfor (int x : v) std::cout << x;'],

  ['easy', 'using namespace in headers', 'Why is `using namespace std;` in a header file considered a bad idea?',
    ['It injects std names into every file that includes the header, risking name clashes', 'It makes the program slower', 'It is a syntax error in headers', 'It disables the standard library'], 0, ['cpp', 'namespaces']],

  ['easy', 'Operator that cannot be overloaded', 'Which of these C++ operators cannot be overloaded?',
    ['. (member access)', '-> (arrow)', '[] (subscript)', '() (call)'], 0, ['cpp', 'operator-overloading']],

  ['easy', 'Overloaded operator plus', 'What does this program print?',
    ['5', '23', '2', '6'], 0, ['cpp', 'operator-overloading'],
    'struct P {\n    int x;\n    P(int x) : x(x) {}\n    P operator+(const P &o) const { return P(x + o.x); }\n};\n\nint main() {\n    P a(2), b(3);\n    P c = a + b;\n    std::cout << c.x;\n}'],

  ['easy', 'catch-all handler', 'Which handler catches an exception of any type in C++?',
    ['catch (...)', 'catch (void)', 'catch (auto)', 'catch (*)'], 0, ['cpp', 'exceptions']],

  ['easy', 'auto deduced type', 'What is the deduced type of x in `auto x = 3.5f;`?',
    ['float', 'double', 'int', 'long double'], 0, ['cpp', 'auto', 'type-deduction']],

  ['easy', 'nullptr overload', 'What does this program print?',
    ['p', 'i', 'It is ambiguous and does not compile', 'Nothing'], 0, ['cpp', 'nullptr', 'overloading'],
    'void f(int)    { std::cout << "i"; }\nvoid f(char *) { std::cout << "p"; }\n\nint main() { f(nullptr); }'],

  ['easy', 'std::array properties', 'Which statement about `std::array<int, 3>` is correct?',
    ['Its size is fixed at compile time and its elements live inline, without heap allocation', 'It can grow with push_back', 'It always allocates its three elements on the heap, in the same way that std::vector does', 'It stores its size only at run time'], 0, ['cpp', 'stl', 'array']],

  ['easy', 'priority_queue order', 'What does this program print?',
    ['4', '1', '3', '8'], 0, ['cpp', 'stl', 'priority-queue'],
    'std::priority_queue<int> pq;\npq.push(3);\npq.push(1);\npq.push(4);\nstd::cout << pq.top();'],

  ['easy', 'enum class scoping', 'Which statement about `enum class Color { Red, Green };` is true?',
    ['Its enumerators are scoped and do not convert implicitly to int', 'Its enumerators convert implicitly to int', 'It cannot be used in a switch', 'Its enumerators are visible in the enclosing scope'], 0, ['cpp', 'enums', 'enum-class']],

  ['medium', 'String literal addition', 'What is wrong with `std::string s = "ab" + "cd";`?',
    ['It does not compile, as two string literals are pointers that cannot be added', 'It compiles and gives "abcd"', 'It compiles but is undefined at run time because the pointers are added together', 'It gives "ab" because the second operand is ignored'], 0, ['cpp', 'strings']],

  ['medium', 'at versus operator[]', 'What is the behavioural difference between `v.at(i)` and `v[i]` on a `std::vector` when i is out of range?',
    ['at throws std::out_of_range, while operator[] is undefined behaviour', 'Both throw std::out_of_range', 'at is undefined behaviour, while operator[] throws', 'Both return a default-constructed element'], 0, ['cpp', 'stl', 'vector', 'exceptions']],

  ['medium', 'Erase-remove idiom', 'What does this program print?',
    ['134', '1324', '1234', '13'], 0, ['cpp', 'stl', 'algorithms', 'vector'],
    'std::vector<int> v{1, 2, 3, 2, 4};\nv.erase(std::remove(v.begin(), v.end(), 2), v.end());\nfor (int x : v) std::cout << x;'],

  ['medium', 'Vector iterator invalidation', 'Why is this code risky?',
    ['push_back may reallocate and invalidate it', 'begin returns a null pointer', 'push_back cannot be called with iterators alive', 'The iterator is const'], 0, ['cpp', 'stl', 'iterators', 'vector'],
    'std::vector<int> v{1, 2, 3};\nauto it = v.begin();\nv.push_back(4);\nstd::cout << *it;'],

  ['medium', 'reserve versus resize', 'What does this program print?',
    ['0 1', '10 1', '0 0', '10 0'], 0, ['cpp', 'stl', 'vector'],
    'std::vector<int> v;\nv.reserve(10);\nstd::cout << v.size() << " " << (v.capacity() >= 10);'],

  ['medium', 'Mutable lambda', 'What does this program print?',
    ['120', '121', '111', '122'], 0, ['cpp', 'lambdas', 'capture'],
    'int c = 0;\nauto f = [c]() mutable { return ++c; };\nint a = f();\nint b = f();\nstd::cout << a << b << c;'],

  ['medium', 'Catch handler order', 'What does this program print?',
    ['E', 'F', 'EF', 'It terminates'], 0, ['cpp', 'exceptions', 'inheritance'],
    'struct E {};\nstruct F : E {};\n\nint main() {\n    try { throw F(); }\n    catch (E &) { std::cout << "E"; }\n    catch (F &) { std::cout << "F"; }\n}'],

  ['medium', 'Stack unwinding', 'What does this program print?',
    ['RC', 'CR', 'C', 'R'], 0, ['cpp', 'exceptions', 'destructors', 'raii'],
    'struct R { ~R() { std::cout << "R"; } };\n\nvoid f() {\n    R r;\n    throw 1;\n}\n\nint main() {\n    try { f(); }\n    catch (int) { std::cout << "C"; }\n}'],

  ['medium', 'Postfix increment overload', 'How does C++ distinguish the overloaded postfix `operator++` from the prefix one?',
    ['The postfix version takes an unused int parameter', 'The postfix version returns a reference instead of a value', 'The postfix version is declared static', 'The postfix version is named operator++post'], 0, ['cpp', 'operator-overloading']],

  ['medium', 'Stream insertion operator', 'Why is `operator<<(std::ostream &, const T &)` usually written as a non-member function?',
    ['Its left operand is the stream, not an object of T', 'Member functions cannot be overloaded', 'Streams cannot be members of classes', 'It must be called before the constructor'], 0, ['cpp', 'operator-overloading', 'streams']],

  ['medium', 'list iterator category', 'Which expression is NOT valid for an iterator `it` of a `std::list<int>`?',
    ['it + 3', '++it', '--it', '*it'], 0, ['cpp', 'stl', 'iterators', 'list']],

  ['medium', 'Unsigned size subtraction', 'What is `v.size() - 1` for an empty `std::vector<int> v`?',
    ['A huge value, because size_t wraps around', '-1', '0', 'It throws an exception'], 0, ['cpp', 'stl', 'vector', 'integer-overflow']],

  ['hard', 'Template versus non-template overload', 'What does this program print?',
    ['ITT', 'III', 'TTT', 'ITI'], 0, ['cpp', 'templates', 'overload-resolution'],
    'template <class T> void p(T) { std::cout << "T"; }\nvoid p(int) { std::cout << "I"; }\n\nint main() {\n    p(1);\n    p(\'a\');\n    p(1.5);\n}'],

  ['hard', 'auto with braces', 'What is the type of x in `auto x = {1, 2, 3};`?',
    ['std::initializer_list<int>', 'std::vector<int>', 'int[3]', 'It is ill-formed'], 0, ['cpp', 'auto', 'type-deduction']],

  ['hard', 'Dangling lambda capture', 'What is wrong with this function?',
    ['The lambda captures a local by reference, which dangles once the function returns', 'Lambdas cannot be returned', 'The capture list of a lambda that is returned from a function must always be empty', 'n has to be declared const'], 0, ['cpp', 'lambdas', 'capture', 'lifetime'],
    'std::function<int()> make() {\n    int n = 7;\n    return [&n]() { return n; };\n}'],

  ['hard', 'Argument-dependent lookup', 'A function `draw(const Shape &)` lives in namespace `gfx`, along with `gfx::Shape`. Why does an unqualified call `draw(s)` with `gfx::Shape s` compile from outside?',
    ['Argument-dependent lookup searches the namespaces of the argument types', 'All namespaces are searched for every call', 'draw is automatically exported to the global namespace', 'The compiler guesses the namespace from the name'], 0, ['cpp', 'namespaces', 'adl']],

  ['hard', 'Self-assignment hazard', 'What goes wrong if `a = a;` runs this copy assignment operator?',
    ['The array is deleted before it is copied from, so the data is lost', 'It leaks the old array because the pointer is overwritten first', 'It copies the array twice, which doubles the amount of memory in use', 'It does not compile'], 0, ['cpp', 'assignment-operator', 'rule-of-three', 'memory'],
    'T &operator=(const T &o) {\n    delete[] p;\n    p = new int[o.n];\n    std::copy(o.p, o.p + o.n, p);\n    n = o.n;\n    return *this;\n}'],

  ['hard', 'throw versus throw e', 'Inside `catch (std::exception &e)`, how does `throw e;` differ from `throw;`?',
    ['throw e copies the exception as its static type, which can slice it; throw rethrows the original', 'throw e rethrows the original; throw creates a new exception', 'They are identical', 'throw e is not allowed in a handler'], 0, ['cpp', 'exceptions', 'slicing']],

  ['hard', 'Exception escaping destructor', 'In C++11 and later, what happens when an exception escapes a destructor that is implicitly noexcept?',
    ['std::terminate is called', 'The exception propagates normally', 'The exception is silently discarded', 'The destructor is retried'], 0, ['cpp', 'exceptions', 'destructors', 'noexcept']],

  ['hard', 'unordered_map rehash', 'After an insertion into a `std::unordered_map` triggers a rehash, what stays valid?',
    ['References and pointers to existing elements, but not iterators', 'Iterators stay valid, but references and pointers to the elements do not', 'Everything stays valid', 'Nothing stays valid'], 0, ['cpp', 'stl', 'unordered-map', 'iterators']],

  ['hard', 'vector of bool', 'Why does `bool &b = v[0];` fail to compile when `v` is a `std::vector<bool>`?',
    ['operator[] returns a proxy object, since bits are packed', 'vector<bool> is not allowed to use references', 'bool references need const', 'v is always empty'], 0, ['cpp', 'stl', 'vector']],

  ['hard', 'Conflicting template deduction', 'Given `template <class T> T mx(T a, T b);`, what happens with the call `mx(1, 2.5)`?',
    ['Compilation fails because T is deduced as both int and double', 'It returns 2.5 as a double', 'It returns 2 as an int', 'It compiles with T chosen as long double so both arguments convert'], 0, ['cpp', 'templates', 'type-deduction']],

  ['hard', 'string_view dangling', 'What is the problem with this code?',
    ['The temporary string dies at the end of the statement, so v dangles', 'string_view cannot be created from a string', 'v owns a copy that leaks', 'The literal "hello" is not null-terminated'], 0, ['cpp', 'strings', 'string-view', 'lifetime'],
    'std::string_view v = std::string("hello");\nstd::cout << v;'],

  ['hard', 'Iterator validity after insert', 'Which operation leaves all existing iterators to other elements valid?',
    ['Inserting a key into a std::map', 'Calling push_back that exceeds a vector\'s capacity', 'Inserting at the front of a std::vector', 'Inserting that triggers a rehash of a std::unordered_set'], 0, ['cpp', 'stl', 'iterators', 'map']],

  ['hard', 'Strict weak ordering', 'Why can `std::sort(v.begin(), v.end(), [](int a, int b) { return a <= b; })` misbehave?',
    ['The comparator violates strict weak ordering, so behaviour is undefined', 'sort needs a unary predicate', 'The lambda must capture v', 'Descending sort needs a stable algorithm, which std::sort does not provide'], 0, ['cpp', 'stl', 'sort', 'undefined-behaviour']],
];
