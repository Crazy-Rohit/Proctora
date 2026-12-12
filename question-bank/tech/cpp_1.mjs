// C & C++ : part 1 - C pointers, arrays, memory, strings, integer rules, undefined behaviour
export default [
  ['easy', 'Pointer declaration', 'In C, what does the declaration `int *p;` create?',
    ['A pointer variable that can hold the address of an int', 'An int variable whose full name is written as *p, with the star included', 'An array of ints of unknown size', 'A function that returns an int'], 0, ['c', 'pointers']],

  ['easy', 'Address-of operator', 'Given `int x = 7;`, what does the expression `&x` evaluate to?',
    ['The memory address of x', 'The value 7', 'A copy of x placed on the heap', 'The size of x in bytes'], 0, ['c', 'pointers']],

  ['easy', 'Write through a pointer', 'After `int x = 7; int *p = &x; *p = 9;` executes, what is the value of x?',
    ['9', '7', 'The address of x', 'Undefined'], 0, ['c', 'pointers']],

  ['easy', 'Array name decay', 'In most expressions, what does the name of an array declared as `int arr[5];` decay to?',
    ['A pointer to its first element', 'A pointer to a copy of the whole array', 'The integer 5', 'A pointer to its last element'], 0, ['c', 'arrays', 'pointers']],

  ['medium', 'Array parameter sizeof', 'On a platform with 8-byte pointers and 4-byte ints, what does the call `f(arr)` print for an array `int arr[10]`?',
    ['8', '40', '10', '4'], 0, ['c', 'arrays', 'sizeof'],
    'void f(int a[10]) {\n    printf("%zu", sizeof(a));\n}'],

  ['easy', 'Null pointer dereference', 'What happens when a C program dereferences a null pointer?',
    ['Undefined behaviour, often a crash', 'It safely yields the value 0', 'The runtime throws a catchable exception', 'The compiler guarantees a fallback value'], 0, ['c', 'pointers', 'undefined-behaviour']],

  ['medium', 'Pointer arithmetic scaling', 'If `int *p` points to an element of an int array and sizeof(int) is 4, by how many bytes does `p + 1` advance the address?',
    ['4', '1', '8', 'It depends on the array length'], 0, ['c', 'pointer-arithmetic']],

  ['medium', 'Pointer subtraction', 'Two pointers p and q point into the same int array and q is 3 elements after p. What does `q - p` evaluate to?',
    ['3, an element count of type ptrdiff_t', '12, always a byte distance', 'The address of the element between them', 'Undefined behaviour'], 0, ['c', 'pointer-arithmetic']],

  ['medium', 'Pointer indexing trace', 'What does this program print?',
    ['30 20', '20 30', '30 30', '10 20'], 0, ['c', 'pointer-arithmetic', 'arrays'],
    'int a[] = {10, 20, 30, 40};\nint *p = a;\nprintf("%d %d", *(p + 2), p[1]);'],

  ['medium', 'Post-increment on pointer', 'What does this program print?',
    ['1 2', '2 2', '1 1', '2 3'], 0, ['c', 'pointer-arithmetic', 'operators'],
    'int a[] = {1, 2, 3};\nint *p = a;\nint x = *p++;\nprintf("%d %d", x, *p);'],

  ['hard', 'Increment through pointer', 'What does this program print, given the difference between `(*p)++` and `*p++`?',
    ['6 6 0', '5 6 1', '6 7 0', '5 7 1'], 0, ['c', 'pointers', 'operators'],
    'int a[] = {5, 6};\nint *p = a;\n(*p)++;\nprintf("%d %d %d", a[0], a[1], (int)(p - a));'],

  ['easy', 'Subscript equivalence', 'In C, the expression `a[i]` is defined as equivalent to which expression?',
    ['*(a + i)', '&(a + i)', '*a + i', 'a + *i'], 0, ['c', 'arrays', 'pointers']],

  ['hard', 'Commutative subscript', 'For `int arr[3] = {7, 8, 9};`, what is the value of the expression `2[arr]`?',
    ['9, because a[i] is *(a + i) and addition is commutative', '8, because the index is counted from the right', 'It is a syntax error', 'Undefined behaviour'], 0, ['c', 'arrays', 'pointers']],

  ['easy', 'malloc contents', 'What does `malloc(n)` guarantee about the contents of the block it returns?',
    ['Nothing: the bytes are uninitialised', 'Every byte is zero', 'Every byte is 0xFF', 'The bytes hold the previous allocation data'], 0, ['c', 'memory', 'malloc']],

  ['easy', 'calloc versus malloc', 'How does `calloc(n, size)` differ from `malloc(n * size)`?',
    ['calloc zero-initialises the memory it returns', 'calloc allocates its memory on the stack instead of the heap', 'calloc can never fail', 'calloc frees the previous block first'], 0, ['c', 'memory', 'malloc']],

  ['medium', 'free of NULL', 'What is the effect of calling `free(NULL)` in C?',
    ['No operation; it is safe', 'Undefined behaviour', 'It aborts the program', 'It frees all heap memory'], 0, ['c', 'memory', 'malloc']],

  ['medium', 'Double free', 'What is the consequence of calling `free` twice on the same pointer value without reassigning it?',
    ['Undefined behaviour, possibly heap corruption', 'The second call is guaranteed to be ignored', 'The second call returns an error code', 'It only causes a harmless memory leak'], 0, ['c', 'memory', 'undefined-behaviour']],

  ['hard', 'realloc failure leak', 'Why is the statement `p = realloc(p, new_size);` considered risky?',
    ['On failure realloc returns NULL and the original block is leaked', 'realloc always frees p before it returns, so the old pointer is left dangling', 'realloc cannot enlarge an existing block', 'realloc does not preserve the old contents'], 0, ['c', 'memory', 'realloc']],

  ['easy', 'Automatic variable storage', 'Where are ordinary local (automatic) variables of a C function typically stored?',
    ['On the call stack', 'On the heap', 'In the read-only text segment', 'In the CPU instruction cache'], 0, ['c', 'memory-layout', 'stack']],

  ['medium', 'Dangling local pointer', 'What is wrong with this function?',
    ['It returns a dangling pointer to a variable whose lifetime has ended', 'It leaks heap memory', 'x is never initialised', 'Functions cannot return pointers in C'], 0, ['c', 'pointers', 'stack', 'undefined-behaviour'],
    'int *make(void) {\n    int x = 42;\n    return &x;\n}'],

  ['medium', 'Static local lifetime', 'What does this program print?',
    ['1 2 3', '1 1 1', '0 1 2', '3 3 3'], 0, ['c', 'static', 'storage-duration'],
    'int counter(void) {\n    static int n = 0;\n    return ++n;\n}\n\nint main(void) {\n    int a = counter();\n    int b = counter();\n    int c = counter();\n    printf("%d %d %d", a, b, c);\n}'],

  ['easy', 'C string representation', 'How is a string represented in C?',
    ['As a char array terminated by a null byte', 'As a built-in string object with a length field', 'As a linked list of characters', 'As an array whose first byte stores the length'], 0, ['c', 'strings']],

  ['medium', 'strlen versus sizeof', 'What does this program print?',
    ['5 6', '5 5', '6 6', '6 5'], 0, ['c', 'strings', 'sizeof'],
    'char s[] = "hello";\nprintf("%zu %zu", strlen(s), sizeof(s));'],

  ['medium', 'String literal modification', 'What is the status of the second statement below?',
    ['Undefined behaviour, since string literals must not be modified', 'Well defined; s becomes "Hi"', 'A compile error because s is not const', 'Well defined; the system makes a private copy of the literal when it is written'], 0, ['c', 'strings', 'undefined-behaviour'],
    'char *s = "hi";\ns[0] = \'H\';'],

  ['medium', 'strcpy overflow', 'Why is `strcpy` considered unsafe?',
    ['It copies up to the null terminator without checking the destination size', 'It cannot copy strings longer than 8 characters', 'It always leaves the destination unterminated', 'It modifies the source string'], 0, ['c', 'strings', 'buffer-overflow']],

  ['medium', 'String comparison pitfall', 'What does the comparison in this snippet actually test, when a and b are of type `char *`?',
    ['Whether the two pointers hold the same address', 'Whether the two strings have the same characters', 'Whether the two strings have the same length', 'Whether a is alphabetically before b'], 0, ['c', 'strings', 'pointers'],
    'if (a == b) {\n    puts("equal");\n}'],

  ['easy', 'strcmp equality', 'What does `strcmp(s1, s2)` return when the two strings have identical contents?',
    ['0', '1', '-1', 'The length of the strings'], 0, ['c', 'strings']],

  ['hard', 'Character constant type', 'In C (not C++), what is the type of the character constant `\'a\'`?',
    ['int', 'char', 'unsigned char', 'short'], 0, ['c', 'types', 'sizeof']],

  ['medium', 'Integer promotion on add', 'What does this program print, assuming 8-bit unsigned char and 32-bit int?',
    ['300', '44', '255', 'Undefined behaviour'], 0, ['c', 'integer-promotion'],
    'unsigned char a = 200, b = 100;\nint c = a + b;\nprintf("%d", c);'],

  ['medium', 'Unsigned wraparound', 'After `unsigned int u = 0; u--;` what is the value of u?',
    ['UINT_MAX, because unsigned arithmetic wraps modulo 2^N', '-1', '0', 'Undefined behaviour'], 0, ['c', 'integer-overflow', 'unsigned']],

  ['medium', 'Signed overflow', 'What does the C standard say about arithmetic overflow of a signed `int`?',
    ['It is undefined behaviour', 'It always wraps around in two\'s complement', 'It saturates at INT_MAX', 'It raises a trap defined by the language'], 0, ['c', 'integer-overflow', 'undefined-behaviour']],

  ['hard', 'Signed versus unsigned compare', 'On a typical 32-bit int platform, what does this program print?',
    ['not less', 'less', 'Nothing; it fails to compile', 'Undefined behaviour'], 0, ['c', 'integer-conversion', 'unsigned'],
    'int a = -1;\nunsigned int b = 1;\nif (a < b) puts("less");\nelse puts("not less");'],

  ['medium', 'Negative integer division', 'In C99 and later, what does this program print?',
    ['-3 -1', '-4 1', '-3 1', '-4 -1'], 0, ['c', 'integer-division', 'operators'],
    'printf("%d %d", -7 / 2, -7 % 2);'],

  ['medium', 'Plain char signedness', 'Is plain `char` in C signed or unsigned?',
    ['Implementation-defined', 'Always signed', 'Always unsigned', 'Signed on little-endian machines only'], 0, ['c', 'types', 'char']],

  ['medium', 'Uninitialised local', 'What is the value of an uninitialised local variable `int x;` declared inside a function?',
    ['Indeterminate; reading it is unreliable', 'Always 0', 'The value left by the previous function call, guaranteed', 'INT_MIN'], 0, ['c', 'initialization', 'undefined-behaviour']],

  ['hard', 'Unsequenced modification', 'Why is the statement `i = i++ + 1;` (with `int i`) a problem in C?',
    ['It modifies i twice without a sequence point, so behaviour is undefined', 'It is a syntax error', 'It always stores i + 1 in i', 'It always leaves i unchanged, because the increment is discarded afterwards'], 0, ['c', 'undefined-behaviour', 'sequence-points']],

  ['medium', 'Out-of-bounds access', 'What is guaranteed when a C program reads `a[5]` from `int a[5]`?',
    ['Nothing: behaviour is undefined', 'An exception is thrown', 'The value 0 is returned', 'The program is stopped with a defined error code'], 0, ['c', 'arrays', 'undefined-behaviour']],

  ['easy', 'Const pointer', 'For `int x = 1; int *const p = &x;` which operation is legal?',
    ['*p = 5;', 'p = NULL;', 'p++;', 'p = &x + 1;'], 0, ['c', 'const', 'pointers']],

  ['medium', 'Pointer to const', 'Given `const int *p = &x;` what can the program NOT do?',
    ['Modify x through p', 'Reassign p to another address', 'Read *p', 'Compare p with NULL'], 0, ['c', 'const', 'pointers']],

  ['medium', 'Row-major layout', 'For `int m[3][4];` which element is stored immediately after `m[0][3]` in memory?',
    ['m[1][0]', 'm[0][4]', 'm[3][0]', 'm[1][3]'], 0, ['c', 'arrays', 'memory-layout']],

  ['hard', 'Pointer to array', 'What does the declaration `int (*p)[4];` declare, and by how many bytes does `p + 1` advance (4-byte ints)?',
    ['A pointer to an array of 4 ints; it advances 16 bytes', 'An array of 4 pointers to int; it advances 8 bytes', 'A pointer to int; it advances 4 bytes', 'A function pointer; it cannot be incremented'], 0, ['c', 'pointers', 'arrays']],

  ['medium', 'void pointer arithmetic', 'Why is arithmetic such as `p + 1` on a `void *` not allowed in standard C?',
    ['void has no size, so the step width is undefined', 'void pointers are always null', 'Pointer addition is only allowed on char pointers', 'The result would be of type int'], 0, ['c', 'pointers', 'void']],

  ['medium', 'memmove for overlap', 'When copying within one buffer where source and destination ranges overlap, which function is required?',
    ['memmove', 'memcpy', 'strcpy', 'memcmp'], 0, ['c', 'memory', 'string-functions']],

  ['medium', 'scanf missing address', 'What is the bug in this code?',
    ['n is passed by value, so scanf writes through an invalid pointer', 'scanf cannot read integer values at all, only strings and single characters', 'The format must be %i, not %d', 'n has to be declared static'], 0, ['c', 'io', 'scanf', 'undefined-behaviour'],
    'int n;\nscanf("%d", n);'],

  ['medium', 'Static array storage', 'Where is a file-scope array `static int table[1000];` typically placed?',
    ['In the BSS segment, zero-initialised at program start', 'On the stack of main', 'On the heap, allocated at first use', 'In the read-only text segment'], 0, ['c', 'memory-layout', 'static']],

  ['easy', 'Infinite recursion', 'What typically happens when a function recurses without a terminating condition?',
    ['The stack overflows and the program crashes', 'The heap is exhausted gracefully', 'The compiler detects it and stops', 'The recursion ends after a fixed depth of 1000 calls'], 0, ['c', 'stack', 'recursion']],

  ['medium', 'Idiomatic malloc sizing', 'What is the main benefit of writing `int *p = malloc(n * sizeof *p);` instead of `malloc(n * sizeof(int))`?',
    ['The size stays correct if the pointer type is changed later', 'It zero-initialises the block', 'It avoids integer overflow in the multiplication of n by the element size', 'It makes the allocation faster'], 0, ['c', 'malloc', 'sizeof']],

  ['hard', 'Pointer invalid after realloc', 'After `int *q = &p[2]; p = realloc(p, 4096);` succeeds and the block moves, what is true of q?',
    ['q may dangle and must not be used', 'q is updated automatically', 'q now points to the first element', 'q stays valid because realloc keeps the address'], 0, ['c', 'realloc', 'pointers', 'undefined-behaviour']],

  ['hard', 'strncpy termination', 'What can happen with `strncpy(dst, src, n)` when strlen(src) >= n?',
    ['dst is not null-terminated', 'dst is truncated and always terminated', 'The function returns NULL', 'The function aborts the program'], 0, ['c', 'strings', 'string-functions']],

  ['medium', 'strtok modifies input', 'Why is it a bug to pass a string literal to `strtok`?',
    ['strtok writes null bytes into the string, but literals are not modifiable', 'strtok requires a string of exactly 8 chars', 'strtok only accepts heap strings', 'strtok copies the string and leaks it'], 0, ['c', 'strings', 'string-functions', 'undefined-behaviour']],

  ['easy', 'Pointer size', 'On a typical 64-bit platform, what is `sizeof(int *)` compared with `sizeof(char *)`?',
    ['Both are 8 bytes', 'int * is 4 bytes and char * is 1 byte', 'int * is 8 and char * is 1', 'They differ based on the pointed-to value'], 0, ['c', 'pointers', 'sizeof']],

  ['easy', 'Dynamic allocation header', 'Which function returns a block of heap memory that remains valid until it is explicitly freed?',
    ['malloc', 'alloca', 'strlen', 'printf'], 0, ['c', 'memory', 'heap']],

  ['medium', 'Memory leak definition', 'What is a memory leak in a C program?',
    ['Heap memory that is no longer reachable but was never freed', 'Writing past the end of a fixed-size array that lives on the stack', 'Using memory after it has been freed', 'Reading an uninitialised variable'], 0, ['c', 'memory', 'heap']],

  ['hard', 'Use after free', 'Which statement about use-after-free is correct?',
    ['It is undefined behaviour even if the memory still appears to hold the old data', 'It is defined as long as the freed block was not reused', 'It always crashes immediately', 'It is only a problem for blocks larger than a page'], 0, ['c', 'memory', 'undefined-behaviour']],

  ['hard', 'Return value of printf', 'What number appears after the newline in the output of this program?',
    ['5', '4', '6', 'hello'], 0, ['c', 'io', 'printf'],
    'int n = printf("hello");\nprintf("\\n%d", n);'],

  ['medium', 'Sizeof not evaluating', 'What does this program print?',
    ['5', '6', '4', 'Undefined behaviour'], 0, ['c', 'sizeof', 'operators'],
    'int i = 5;\nsize_t s = sizeof(i++);\nprintf("%d", i);'],
];
