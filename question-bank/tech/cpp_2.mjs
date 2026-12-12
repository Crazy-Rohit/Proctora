// C & C++ : part 2 - C structs/unions/enums, preprocessor, storage classes, bitwise, function pointers, UB
export default [
  ['easy', 'Struct member access', 'Given `struct P *p;` pointing to a valid struct with a member `x`, which expression is equivalent to `p->x`?',
    ['(*p).x', '*(p.x)', '&p.x', 'p.x'], 0, ['c', 'structs']],

  ['easy', 'Enum default values', 'What is the value of `BLUE` in `enum Color { RED, GREEN, BLUE };`?',
    ['2', '3', '0', '1'], 0, ['c', 'enums']],

  ['easy', 'typedef purpose', 'What does `typedef unsigned long ulong;` do?',
    ['Creates an alias name for an existing type', 'Creates a new distinct integer type', 'Allocates a variable called ulong', 'Defines a macro that is replaced by the preprocessor'], 0, ['c', 'typedef']],

  ['easy', 'Macro substitution stage', 'When are `#define` macros expanded, and how?',
    ['Before compilation, by textual substitution', 'At run time, by symbol lookup', 'By the linker, after code generation', 'During compilation, with full type checking'], 0, ['c', 'preprocessor']],

  ['easy', 'Include guards', 'What is the purpose of `#ifndef FOO_H` / `#define FOO_H` / `#endif` around a header file?',
    ['To stop the header contents being included twice in one translation unit', 'To make the compiled header load faster at run time by caching it in memory', 'To make all functions in it static', 'To export the header to other programs'], 0, ['c', 'preprocessor', 'headers']],

  ['easy', 'Bitwise operators trace', 'What does this program print?',
    ['1 7 6', '1 6 7', '7 1 6', '0 7 6'], 0, ['c', 'bitwise'],
    'printf("%d %d %d", 5 & 3, 5 | 3, 5 ^ 3);'],

  ['easy', 'Left shift as multiply', 'What is the value of `3 << 2` for ordinary int operands?',
    ['12', '6', '9', '5'], 0, ['c', 'bitwise', 'shifts']],

  ['easy', 'Function pointer declaration', 'Which declaration makes `fp` a pointer to a function taking two ints and returning an int?',
    ['int (*fp)(int, int);', 'int *fp(int, int);', 'int fp(*int, *int);', 'int (fp*)(int, int);'], 0, ['c', 'function-pointers']],

  ['easy', 'main return value', 'By convention, what does returning 0 from `main` signal to the operating system?',
    ['Successful termination', 'An unspecified error', 'That the program should be restarted', 'That no output was produced'], 0, ['c', 'main']],

  ['easy', 'Unsafe gets', 'Which standard input function was removed in C11 because it cannot limit how many characters it stores?',
    ['gets', 'fgets', 'getchar', 'scanf'], 0, ['c', 'io', 'buffer-overflow']],

  ['easy', 'fopen failure', 'What does `fopen` return if the file cannot be opened?',
    ['NULL', '-1', '0 as an int file descriptor', 'EOF'], 0, ['c', 'files', 'io']],

  ['easy', 'Include quote forms', 'How does `#include "util.h"` typically differ from `#include <util.h>`?',
    ['Quotes search the including file\'s directory first, then the system paths', 'Quotes include the file only once', 'Angle brackets include the file at run time', 'There is never any difference'], 0, ['c', 'preprocessor', 'headers']],

  ['easy', 'Character arithmetic', 'In an ASCII environment, what does this statement print?',
    ['66', 'B', 'A1', '65'], 0, ['c', 'chars', 'integer-promotion'],
    'printf("%d", \'A\' + 1);'],

  ['easy', 'Short-circuit evaluation', 'What does this program print?',
    ['1 0', '1 1', '0 0', '0 1'], 0, ['c', 'operators', 'short-circuit'],
    'int x = 0, y = 0;\nif (x++ && y++) { }\nprintf("%d %d", x, y);'],

  ['easy', 'Pre and post increment', 'What does this program print?',
    ['5 7 7', '5 6 7', '6 7 7', '6 6 6'], 0, ['c', 'operators', 'increment'],
    'int i = 5;\nint a = i++;\nint b = ++i;\nprintf("%d %d %d", a, b, i);'],

  ['easy', 'assert and NDEBUG', 'What happens to `assert(cond)` calls when the macro NDEBUG is defined at compile time?',
    ['They expand to nothing and are not evaluated', 'They always abort the program, whether or not the condition holds', 'They are checked once at startup', 'They are converted into warnings'], 0, ['c', 'preprocessor', 'assert']],

  ['easy', 'Type produced by sizeof', 'What is the type of the value produced by `sizeof`?',
    ['size_t, an unsigned integer type', 'int', 'long, always signed', 'ptrdiff_t'], 0, ['c', 'sizeof', 'types']],

  ['easy', 'Bitwise NOT of zero', 'On a two\'s complement platform, what does `printf("%d", ~0);` print?',
    ['-1', '0', '1', '2147483647'], 0, ['c', 'bitwise']],

  ['easy', 'Declaration versus definition', 'What distinguishes `extern int count;` from `int count = 0;` at file scope?',
    ['The first only declares count; the second defines it and reserves storage', 'The first reserves storage; the second does not', 'The first is a local variable', 'There is no difference'], 0, ['c', 'extern', 'linkage']],

  ['easy', 'Unsigned right shift', 'What is the value of `20u >> 1`?',
    ['10', '40', '5', '19'], 0, ['c', 'bitwise', 'shifts']],

  ['medium', 'Struct padding', 'On a typical platform where int is 4 bytes with 4-byte alignment, what is the usual size of `struct { char c; int i; }`?',
    ['8', '5', '4', '6'], 0, ['c', 'structs', 'alignment']],

  ['medium', 'Union size', 'What is the size of `union U { int i; char c[8]; };` on a typical platform with 4-byte int alignment?',
    ['8', '12', '4', '1'], 0, ['c', 'unions', 'sizeof']],

  ['medium', 'Enum explicit values', 'What does this program print?',
    ['6 2', '6 1', '5 2', '1 2'], 0, ['c', 'enums'],
    'enum { X = 5, Y, Z = 1, W };\nprintf("%d %d", Y, W);'],

  ['medium', 'Macro without parentheses', 'What does this program print?',
    ['11', '25', '10', '13'], 0, ['c', 'preprocessor', 'macros'],
    '#define SQUARE(x) x * x\nprintf("%d", SQUARE(2 + 3));'],

  ['medium', 'Macro double evaluation', 'What is the problem with calling `MAX(i++, 0)` when MAX is defined as shown?',
    ['The argument i++ may be evaluated twice, giving undefined results', 'Macros cannot take two arguments', 'The call is evaluated entirely at compile time and never at run time', 'MAX returns the wrong type'], 0, ['c', 'preprocessor', 'macros', 'undefined-behaviour'],
    '#define MAX(a, b) ((a) > (b) ? (a) : (b))'],

  ['medium', 'Stringizing operator', 'What does this program print?',
    ['abc+1', 'The value of abc plus 1', '"abc"', 'abc + 1 evaluated as 0'], 0, ['c', 'preprocessor', 'macros'],
    '#define STR(x) #x\nputs(STR(abc+1));'],

  ['medium', 'File scope static', 'What does the `static` keyword do to a function or variable declared at file scope?',
    ['Gives it internal linkage, so other files cannot refer to it', 'Moves it onto the stack', 'Makes it constant', 'Makes it visible to every file'], 0, ['c', 'static', 'linkage']],

  ['medium', 'extern across files', 'File a.c defines `int total = 0;`. How should b.c correctly access the same variable?',
    ['Declare `extern int total;` in b.c', 'Define `int total = 0;` again in b.c', 'Declare `static int total;` in b.c', 'Use `#define total` in b.c'], 0, ['c', 'extern', 'linkage']],

  ['medium', 'volatile meaning', 'What does the `volatile` qualifier tell the compiler?',
    ['Every access to the object must actually be performed as written', 'The object is kept only in a CPU register and is never written back to memory', 'The object is constant', 'The object is thread-safe'], 0, ['c', 'volatile']],

  ['medium', 'Set a bit', 'Which statement sets bit n of the unsigned variable x, leaving the other bits unchanged?',
    ['x |= (1u << n);', 'x &= (1u << n);', 'x ^= ~(1u << n);', 'x = 1u << n;'], 0, ['c', 'bitwise', 'bit-manipulation']],

  ['medium', 'Test a bit', 'Which expression yields 1 if bit n of unsigned x is set, and 0 otherwise?',
    ['(x >> n) & 1', 'x & n', '(x << n) | 1', 'x % n'], 0, ['c', 'bitwise', 'bit-manipulation']],

  ['medium', 'Clear lowest set bit', 'For a nonzero unsigned x, what does `x & (x - 1)` compute?',
    ['x with its lowest set bit cleared', 'x with its highest set bit cleared', 'x negated', 'The number of set bits'], 0, ['c', 'bitwise', 'bit-manipulation']],

  ['medium', 'switch fallthrough', 'What does this program print?',
    ['bc', 'b', 'abc', 'bcd'], 0, ['c', 'control-flow', 'switch'],
    'int x = 2;\nswitch (x) {\n    case 1: printf("a");\n    case 2: printf("b");\n    case 3: printf("c"); break;\n    default: printf("d");\n}'],

  ['medium', 'Array of function pointers', 'What does this program print?',
    ['7 12', '12 7', '7 7', '12 12'], 0, ['c', 'function-pointers', 'arrays'],
    'int add(int a, int b) { return a + b; }\nint mul(int a, int b) { return a * b; }\n\nint main(void) {\n    int (*op[2])(int, int) = { add, mul };\n    int r0 = op[0](3, 4);\n    int r1 = op[1](3, 4);\n    printf("%d %d", r0, r1);\n}'],

  ['medium', 'Precedence of equality', 'This code is meant to test whether x is even. What does it actually print?',
    ['0', '1', '2', 'It does not compile'], 0, ['c', 'operators', 'precedence'],
    'int x = 2;\nprintf("%d", x & 1 == 0);'],

  ['medium', 'Designated initializer', 'What does this program print?',
    ['0 2', '2 0', '2 2', 'Undefined behaviour'], 0, ['c', 'structs', 'initialization'],
    'struct P { int x, y; };\nstruct P p = { .y = 2 };\nprintf("%d %d", p.x, p.y);'],

  ['medium', 'Comma operator', 'What is the value of `a` after this declaration?',
    ['3', '1', '2', '6'], 0, ['c', 'operators', 'comma'],
    'int a = (1, 2, 3);'],

  ['medium', 'Function name as pointer', 'Given `int add(int, int);`, which statement about `fp = add;` and `fp = &add;` is correct?',
    ['They are equivalent because a function name decays to a pointer', 'Only the second compiles', 'Only the first compiles', 'The second creates a pointer to a pointer'], 0, ['c', 'function-pointers']],

  ['hard', 'Struct member reordering', 'On a typical platform (4-byte int aligned to 4), how do the sizes of `struct A { char a; int b; char c; }` and `struct B { int b; char a; char c; }` compare?',
    ['A is 12 bytes, B is 8 bytes', 'Both are 8 bytes', 'Both are 6 bytes', 'A is 8 bytes, B is 12 bytes'], 0, ['c', 'structs', 'alignment']],

  ['hard', 'Token pasting', 'What does this program print?',
    ['7', 'xy', '0', 'It fails to compile'], 0, ['c', 'preprocessor', 'macros'],
    '#define CAT(a, b) a##b\nint xy = 7;\nprintf("%d", CAT(x, y));'],

  ['hard', 'volatile and threads', 'Which guarantee does `volatile` NOT provide in standard C when two threads share a variable?',
    ['Atomicity and inter-thread ordering of accesses', 'That each access reaches the object', 'That accesses are not removed by the optimiser', 'That the object is not cached in a register across accesses'], 0, ['c', 'volatile', 'concurrency']],

  ['hard', 'restrict qualifier', 'What does `restrict` on `int *restrict a, int *restrict b` promise, and what if the promise is broken?',
    ['Objects accessed via a are not accessed via b; breaking it is undefined behaviour', 'a and b must point to the same object; breaking it is a compile error', 'a and b are read-only; breaking it is a warning', 'a and b are thread-local; breaking it is a data race'], 0, ['c', 'restrict', 'undefined-behaviour']],

  ['hard', 'Right shift of negative', 'What does the C standard say about `-8 >> 1` for a signed int?',
    ['The result is implementation-defined', 'It is always -4', 'It is undefined behaviour', 'It is always 2147483644'], 0, ['c', 'bitwise', 'shifts']],

  ['hard', 'Shift by type width', 'For a 32-bit int `x`, what is the status of the expression `x << 32`?',
    ['Undefined behaviour', 'Always 0', 'Always x', 'Implementation-defined but always terminating'], 0, ['c', 'bitwise', 'shifts', 'undefined-behaviour']],

  ['hard', 'qsort comparator overflow', 'Why can this qsort comparator for ints give wrong results?',
    ['The subtraction can overflow for large values of opposite sign', 'qsort requires the comparator to return only 0 or 1, never negative values', 'The void pointers must be cast to long', 'a and b are swapped'], 0, ['c', 'qsort', 'function-pointers', 'integer-overflow'],
    'int cmp(const void *a, const void *b) {\n    return *(const int *)a - *(const int *)b;\n}'],

  ['hard', 'getchar return type', 'Why should the result of `getchar()` be stored in an `int` rather than a `char`?',
    ['EOF is outside the char range and must be distinguishable from valid characters', 'getchar returns a 32-bit Unicode code point', 'char cannot hold letters', 'int is faster to compare'], 0, ['c', 'io', 'types', 'eof']],

  ['hard', 'Flexible array member', 'Given `struct S { int n; char data[]; };` what is the right way to allocate an object with room for 20 data bytes?',
    ['malloc(sizeof(struct S) + 20)', 'malloc(sizeof(struct S))', 'malloc(sizeof(struct S) * 20)', 'malloc(20)'], 0, ['c', 'structs', 'malloc']],

  ['hard', 'Optimiser and signed overflow', 'Why may an optimising compiler remove the check `if (x + 1 < x)` for a signed int `x`?',
    ['Signed overflow is undefined, so the compiler may assume it never occurs', 'Because the comparison is always true', 'Because int is unsigned by default', 'Because the check is only ever evaluated at link time, after code generation'], 0, ['c', 'undefined-behaviour', 'optimisation', 'integer-overflow']],

  ['hard', 'Reverse loop with size_t', 'What is wrong with `for (size_t i = n - 1; i >= 0; i--)` used to walk an array backwards?',
    ['i is unsigned, so i >= 0 is always true and the loop never ends correctly', 'size_t cannot be decremented', 'n - 1 is evaluated as a float', 'The loop runs only once'], 0, ['c', 'unsigned', 'loops', 'integer-overflow']],

  ['hard', 'Strict aliasing', 'Which access violates the strict aliasing rule and is therefore undefined behaviour?',
    ['Reading a float object through an `int *` lvalue', 'Reading any object through an `unsigned char *`', 'Reading an int object through an `unsigned int *`', 'Reading a struct member through its own member type'], 0, ['c', 'undefined-behaviour', 'aliasing']],

  ['hard', 'Incompatible function pointer call', 'A program converts an `int (*)(int)` pointer to `void (*)(void)` and calls the function through the converted pointer. What is the status?',
    ['Undefined behaviour, since the types are incompatible', 'Well defined; the argument is ignored', 'A compile error is required', 'Well defined; the return value is discarded'], 0, ['c', 'function-pointers', 'undefined-behaviour']],

  ['hard', 'Promotion in bitwise NOT', 'On a platform with 32-bit int, what does this program print?',
    ['-2', '254', '0', '-1'], 0, ['c', 'integer-promotion', 'bitwise'],
    'unsigned char c = 1;\nprintf("%d", ~c);'],
];
