// Java: JVM/JRE/JDK, memory and GC, primitives and wrappers, strings, immutability, access modifiers, static/final.
export default [
  ['easy', 'JDK versus JRE', 'Which statement correctly distinguishes the JDK from the JRE?',
    ['The JDK adds development tools such as javac on top of the runtime', 'The JRE includes the javac compiler and debugger, but the JDK does not', 'The JDK runs only on Windows and Linux, while the JRE runs on every platform', 'The JRE contains the full source code of the standard library for debugging'], 0, ['jvm', 'jdk', 'jre']],
  ['easy', 'What javac produces', 'What does the javac compiler produce from a .java source file?',
    ['Platform-independent bytecode stored in .class files', 'Native machine code for the current operating system', 'A JAR file ready for deployment', 'An interpreted script that needs no further processing'], 0, ['jvm', 'bytecode', 'compilation']],
  ['easy', 'Role of the JVM', 'What is the main role of the Java Virtual Machine?',
    ['To execute Java bytecode and abstract away the operating system', 'To convert Java source code directly into HTML pages for the browser', 'To store all objects of an application in a relational database', 'To download the required libraries from the internet at compile time'], 0, ['jvm', 'basics']],
  ['easy', 'Standard main signature', 'Which method signature is the classic entry point recognised by the JVM when launching a class?',
    ['public static void main(String[] args)', 'protected static void main(String[] args)', 'public static int main(String[] args)', 'public static void main(String args, String[] rest)'], 0, ['jvm', 'basics', 'main']],
  ['easy', 'Where objects live', 'In a typical JVM, where are objects allocated and where do local primitive variables of a method live?',
    ['Objects on the heap, primitive locals in the method\'s stack frame', 'Objects in the stack frame of the method, local primitives on the shared heap', 'Both objects and local primitives always live on the heap', 'Both objects and local primitives always live in the method area'], 0, ['memory', 'heap', 'stack']],
  ['medium', 'StackOverflowError cause', 'Which situation most typically causes a StackOverflowError?',
    ['A recursive method with no terminating condition', 'Creating millions of small objects that stay referenced', 'Opening too many files at once', 'Loading too many classes into Metaspace'], 0, ['memory', 'stack', 'errors']],
  ['easy', 'OutOfMemoryError meaning', 'When is java.lang.OutOfMemoryError: Java heap space typically thrown?',
    ['When an allocation still cannot fit in the heap after a collection', 'When a method recurses too deeply and exhausts the thread stack', 'When a variable is assigned null too many times in a loop', 'When two threads access the same object without synchronization'], 0, ['memory', 'heap', 'errors']],
  ['easy', 'Purpose of GC', 'What is the purpose of garbage collection in Java?',
    ['To reclaim the memory of objects that are no longer reachable', 'To compile frequently executed methods into native machine code', 'To remove unused import statements and dead code from the source files', 'To close all open files and sockets when the program exits'], 0, ['memory', 'gc']],
  ['medium', 'GC eligibility', 'When does an object become eligible for garbage collection?',
    ['When no chain of references from live threads or static fields can reach it', 'As soon as System.gc() is called anywhere in the program, regardless of references', 'When its finalize method has been written for the class', 'When its reference count drops to zero and the class is unloaded'], 0, ['memory', 'gc', 'reachability']],
  ['medium', 'Circular references and GC', 'Two objects reference each other, and nothing else in the program references either of them. What happens to them?',
    ['Both are eligible, because they are unreachable from any root', 'They can never be collected, because they still reference each other', 'Only the one that was created first is collected, the other stays', 'They are collected only after the JVM exits, during shutdown'], 0, ['memory', 'gc', 'reachability']],
  ['medium', 'System.gc is a hint', 'What does calling System.gc() guarantee?',
    ['Nothing definite: it is only a suggestion that the JVM may ignore', 'That a full collection finishes before the call returns to the caller', 'That all unreachable objects are freed immediately by the collector', 'That the finalizers of all unreachable objects run exactly once'], 0, ['memory', 'gc']],
  ['medium', 'Metaspace', 'Since Java 8, where does the HotSpot JVM store class metadata, replacing the old PermGen space?',
    ['In Metaspace, which uses native memory', 'In the young generation of the heap', 'On the thread stack of the main thread', 'In the CPU cache of the JIT compiler'], 0, ['memory', 'jvm', 'metaspace']],
  ['medium', 'Young generation allocation', 'In a generational garbage collector, where are most newly created objects first allocated?',
    ['In the young generation, usually in the Eden space of the heap', 'Directly in the old generation, where long-lived objects stay', 'In Metaspace, together with the class metadata', 'On the stack of the thread that creates them, until they escape'], 0, ['memory', 'gc', 'generations']],
  ['medium', 'Why avoid finalize', 'Why is relying on the finalize() method to release resources discouraged?',
    ['There is no guarantee when, or even whether, it will run', 'It can be used only with static fields and never with instance fields', 'It runs on every method call and slows the program down badly', 'It is executed only for objects that are stored in arrays'], 0, ['memory', 'gc', 'resources']],
  ['medium', 'Class loader delegation', 'What does the parent delegation model of Java class loaders mean?',
    ['A loader asks its parent to load a class before trying to load it itself', 'A class loader always loads the class itself and never asks others', 'Child class loaders are always loaded before the bootstrap class loader', 'Classes are loaded in alphabetical order of their fully qualified names'], 0, ['jvm', 'classloader']],
  ['easy', 'JIT compiler', 'What does the JIT compiler in the JVM do?',
    ['Compiles hot bytecode to native machine code while the program runs', 'Translates Java source into bytecode before the program is packaged', 'Checks the source code for style violations and unused variables', 'Encrypts class files before they are loaded into the JVM'], 0, ['jvm', 'jit']],
  ['easy', 'Number of primitive types', 'How many primitive data types does Java define?',
    ['8', '6', '10', '12'], 0, ['primitives', 'basics']],
  ['easy', 'Default value of int field', 'What is the value of an uninitialised instance field declared as `int count;`?',
    ['0', 'null', '-1', 'It is a compile-time error to read it'], 0, ['primitives', 'defaults']],
  ['easy', 'Size of int', 'How many bits does a Java int occupy, independent of the platform?',
    ['32', '16', '64', 'It depends on the processor'], 0, ['primitives', 'basics']],
  ['medium', 'The char type', 'Which statement about the Java char type is correct?',
    ['It is an unsigned 16-bit integral type holding a UTF-16 code unit', 'It is a signed 8-bit type that holds only ASCII character values', 'It is a 32-bit type that always holds one complete Unicode code point', 'It is a reference type that wraps a String of length one'], 0, ['primitives', 'char']],
  ['medium', 'Integer overflow', 'What does this code print?',
    ['-2147483648', '2147483648', '0', 'It throws ArithmeticException'], 0, ['primitives', 'overflow'],
    `public class Main {
    public static void main(String[] args) {
        int x = Integer.MAX_VALUE;
        x++;
        System.out.println(x);
    }
}`],
  ['medium', 'Division and remainder signs', 'What does this code print?',
    ['3 1 -1', '3 -1 1', '3.5 1 -1', '4 -1 1'], 0, ['primitives', 'operators'],
    `public class Main {
    public static void main(String[] args) {
        System.out.println(7 / 2 + " " + 7 % -3 + " " + -7 % 3);
    }
}`],
  ['medium', 'Integer cache', 'With default JVM settings, what does this code print?',
    ['true false', 'true true', 'false false', 'false true'], 0, ['wrappers', 'integer-cache', 'equality'],
    `public class Main {
    public static void main(String[] args) {
        Integer a = 127, b = 127;
        Integer c = 128, d = 128;
        System.out.println((a == b) + " " + (c == d));
    }
}`],
  ['hard', 'Wrapper equals type mismatch', 'What does this code print?',
    ['false', 'true', 'It does not compile', 'It throws ClassCastException'], 0, ['wrappers', 'equals', 'autoboxing'],
    `public class Main {
    public static void main(String[] args) {
        Long l = 1L;
        System.out.println(l.equals(1));
    }
}`],
  ['easy', 'Autoboxing definition', 'What is autoboxing in Java?',
    ['The automatic conversion of a primitive into its wrapper object', 'The automatic conversion of a String into an array of characters', 'The compiler automatically inlining small methods at each call site', 'The JVM moving objects between heap generations automatically'], 0, ['wrappers', 'autoboxing']],
  ['medium', 'Unboxing null', 'What happens when this code runs?',
    ['A NullPointerException is thrown at the assignment to j', 'j is assigned the default value 0 since null unboxes to zero', 'It does not compile because an Integer cannot become an int', 'j is assigned null, since unboxing simply copies the reference'], 0, ['wrappers', 'autoboxing', 'npe'],
    `public class Main {
    public static void main(String[] args) {
        Integer i = null;
        int j = i;
        System.out.println(j);
    }
}`],
  ['easy', 'Floating point equality', 'What does this code print?',
    ['false', 'true', '0.0', 'It does not compile'], 0, ['primitives', 'floating-point'],
    `public class Main {
    public static void main(String[] args) {
        System.out.println(0.1 + 0.2 == 0.3);
    }
}`],
  ['medium', 'NaN comparison', 'What does this code print?',
    ['false', 'true', 'NaN', 'It throws ArithmeticException'], 0, ['primitives', 'floating-point', 'nan'],
    `public class Main {
    public static void main(String[] args) {
        double n = 0.0 / 0.0;
        System.out.println(n == n);
    }
}`],
  ['medium', 'Floating point divide by zero', 'What does this code print?',
    ['Infinity', 'It throws ArithmeticException', '0.0', 'NaN'], 0, ['primitives', 'floating-point', 'division'],
    `public class Main {
    public static void main(String[] args) {
        System.out.println(1.0 / 0);
    }
}`],
  ['medium', 'Lossy conversion error', 'What happens when this code is compiled?',
    ['Compile-time error: lossy conversion from int to byte', 'It compiles, and b becomes 11 after an implicit narrowing', 'It compiles but throws an exception at runtime', 'It compiles and b becomes 0 because the value overflows'], 0, ['primitives', 'type-conversion'],
    `public class Main {
    public static void main(String[] args) {
        byte b = 10;
        b = b + 1;
        System.out.println(b);
    }
}`],
  ['hard', 'Compound assignment cast', 'What does this code print?',
    ['-128', '128', '127', 'It does not compile'], 0, ['primitives', 'overflow', 'operators'],
    `public class Main {
    public static void main(String[] args) {
        byte b = 127;
        b += 1;
        System.out.println(b);
    }
}`],
  ['hard', 'Char arithmetic', 'What does this code print on its two lines?',
    ['b then 99', 'b then c', '98 then 99', 'b then b1'], 0, ['primitives', 'char', 'operators'],
    `public class Main {
    public static void main(String[] args) {
        char c = 'a';
        c += 1;
        System.out.println(c);
        System.out.println(c + 1);
    }
}`],
  ['hard', 'Ternary numeric promotion', 'What does this code print?',
    ['1.0', '1', '2.0', 'It does not compile'], 0, ['operators', 'ternary', 'type-conversion'],
    `public class Main {
    public static void main(String[] args) {
        System.out.println(true ? 1 : 2.0);
    }
}`],
  ['hard', 'Ternary hidden unboxing', 'What happens when this code runs?',
    ['A NullPointerException is thrown at runtime', 'It prints null, as the result stays a reference', 'It prints 0, since null unboxes to the default value', 'It does not compile because the types differ'], 0, ['operators', 'ternary', 'autoboxing', 'npe'],
    `public class Main {
    public static void main(String[] args) {
        boolean flag = true;
        Integer x = null;
        Integer r = flag ? x : 0;
        System.out.println(r);
    }
}`],
  ['easy', 'String immutability', 'What does it mean that java.lang.String is immutable?',
    ['The contents of a String cannot be changed after it is created', 'A String variable can never be reassigned to refer to another string', 'A String can only contain ASCII characters, not Unicode text', 'A String can be modified only by one thread at a time, via a lock'], 0, ['strings', 'immutability']],
  ['easy', 'String pool purpose', 'What is the String pool (string intern pool)?',
    ['A cache holding one shared instance of each distinct string literal', 'A thread pool dedicated to running string-processing tasks in parallel', 'A list of all strings that were created with new String()', 'A file that holds all localised messages of the application'], 0, ['strings', 'string-pool']],
  ['medium', 'String equality operators', 'What does this code print?',
    ['true false true', 'true true true', 'false false true', 'true false false'], 0, ['strings', 'string-pool', 'equality'],
    `public class Main {
    public static void main(String[] args) {
        String a = "hi";
        String b = "hi";
        String c = new String("hi");
        System.out.println((a == b) + " " + (a == c) + " " + a.equals(c));
    }
}`],
  ['medium', 'String intern', 'What does this code print?',
    ['true', 'false', 'hi', 'It does not compile'], 0, ['strings', 'string-pool', 'intern'],
    `public class Main {
    public static void main(String[] args) {
        String c = new String("hi").intern();
        System.out.println(c == "hi");
    }
}`],
  ['medium', 'Runtime concatenation identity', 'What does this code print?',
    ['false', 'true', 'ab', 'It does not compile'], 0, ['strings', 'string-pool', 'concatenation'],
    `public class Main {
    public static void main(String[] args) {
        String x = "a";
        String y = x + "b";
        System.out.println(y == "ab");
    }
}`],
  ['hard', 'Constant folding with final', 'What does this code print?',
    ['true', 'false', 'ab', 'It does not compile'], 0, ['strings', 'string-pool', 'constants'],
    `public class Main {
    public static void main(String[] args) {
        final String x = "a";
        String y = x + "b";
        System.out.println(y == "ab");
    }
}`],
  ['easy', 'StringBuilder purpose', 'Why is StringBuilder preferred over String concatenation with + inside a long loop?',
    ['It appends to one buffer instead of creating a new String each time', 'It is automatically thread-safe, which makes concatenation much cheaper', 'It stores its content in the string pool, so the text is shared', 'It sorts the characters while appending them to the buffer'], 0, ['strings', 'stringbuilder', 'performance']],
  ['medium', 'StringBuffer versus StringBuilder', 'What is the main difference between StringBuffer and StringBuilder?',
    ['StringBuffer methods are synchronized, StringBuilder methods are not', 'StringBuilder is immutable while StringBuffer is a mutable class', 'StringBuffer can hold only ASCII text, while StringBuilder holds Unicode', 'StringBuilder cannot append numbers, only strings and characters'], 0, ['strings', 'stringbuilder', 'thread-safety']],
  ['medium', 'String methods return new strings', 'What does this code print?',
    ['java', 'It prints the upper-case text', 'null', 'It does not compile'], 0, ['strings', 'immutability'],
    `public class Main {
    public static void main(String[] args) {
        String s = "java";
        s.toUpperCase();
        System.out.println(s);
    }
}`],
  ['easy', 'Length of string and array', 'Which pair of expressions correctly gets the length of a String s and of an array arr?',
    ['s.length() and arr.length', 's.length and arr.length()', 's.size() and arr.size()', 's.length() and arr.length()'], 0, ['strings', 'arrays', 'basics']],
  ['medium', 'substring bounds', 'What does this code print?',
    ['cd', 'cde', 'bcd', 'dc'], 0, ['strings', 'substring'],
    `public class Main {
    public static void main(String[] args) {
        System.out.println("abcdef".substring(2, 4));
    }
}`],
  ['medium', 'Concatenating null', 'What does this code print?',
    ['nullx12', 'x12', 'nullx3', 'It throws NullPointerException'], 0, ['strings', 'concatenation', 'null'],
    `public class Main {
    public static void main(String[] args) {
        String s = null;
        System.out.println(s + "x" + 1 + 2);
    }
}`],
  ['medium', 'Plus operator evaluation order', 'What does this code print?',
    ['3345', '12345', '3 3 4 5', '15'], 0, ['strings', 'operators', 'concatenation'],
    `public class Main {
    public static void main(String[] args) {
        System.out.println(1 + 2 + "3" + 4 + 5);
    }
}`],
  ['medium', 'Char plus char plus string', 'What does this code print?',
    ['195c', 'abc', 'a98c', '195'], 0, ['strings', 'char', 'concatenation'],
    `public class Main {
    public static void main(String[] args) {
        System.out.println('a' + 'b' + "c");
    }
}`],
  ['hard', 'split drops trailing empties', 'What does this code print?',
    ['2', '4', '3', '0'], 0, ['strings', 'split'],
    `public class Main {
    public static void main(String[] args) {
        System.out.println("a,b,,".split(",").length);
    }
}`],
  ['medium', 'Defensive copy for immutability', 'A class has private final fields and no setters, but one field is a mutable java.util.Date. What else is needed for the class to be truly immutable?',
    ['Copy the Date in the constructor and the getter so callers cannot mutate it', 'Declare the Date field volatile so that changes become visible to all threads', 'Make the Date field static so that all instances share one copy', 'Nothing more: final fields already guarantee deep immutability of objects'], 0, ['immutability', 'design', 'defensive-copy']],
  ['medium', 'Why strings suit hash keys', 'Why are String objects well suited as keys in a HashMap?',
    ['Immutability means their hash code cannot change while they are keys', 'They are always stored in sorted order inside the HashMap buckets', 'Their hashCode is always unique, so a HashMap never has collisions', 'They are automatically synchronized, so the HashMap itself becomes thread-safe'], 0, ['strings', 'immutability', 'hashmap']],
  ['easy', 'Private access', 'Which code can access a private member of a class?',
    ['Only code inside the declaring top-level class', 'Any class that lives in the same package as the declaring class', 'Any subclass of the declaring class, whatever package it lives in', 'Any class in the same JAR file as the declaring class'], 0, ['access-modifiers', 'private']],
  ['easy', 'Default package-private access', 'What access does a member have when it is declared with no access modifier?',
    ['Package-private: visible to classes in the same package', 'Public: visible to every class in every package', 'Private: visible only to code inside the class that declares it', 'Protected: visible to all subclasses in every package'], 0, ['access-modifiers', 'package-private']],
  ['medium', 'Protected access', 'Which code can access a protected member of a class?',
    ['The same package and subclasses, even those in other packages', 'Only subclasses in the same package; subclasses elsewhere are excluded', 'Only classes that are located in other packages', 'Only the class that declares it, and nothing else'], 0, ['access-modifiers', 'protected']],
  ['easy', 'Static members', 'What does declaring a field static mean?',
    ['It belongs to the class and is shared by all instances', 'The field can never be read after the first object is created', 'Every instance gets its own separate copy of the field value', 'The field is final by default and cannot be reassigned'], 0, ['static', 'basics']],
  ['hard', 'Static method hiding', 'What does this code print?',
    ['A', 'B', 'It does not compile', 'It throws an exception'], 0, ['static', 'inheritance', 'polymorphism'],
    `public class Main {
    static class A { static String who() { return "A"; } }
    static class B extends A { static String who() { return "B"; } }
    public static void main(String[] args) {
        A a = new B();
        System.out.println(a.who());
    }
}`],
  ['medium', 'Final reference', 'What does this code print?',
    ['ab', 'a', 'It does not compile', 'It throws an exception'], 0, ['final', 'references'],
    `public class Main {
    public static void main(String[] args) {
        final StringBuilder sb = new StringBuilder("a");
        sb.append("b");
        System.out.println(sb);
    }
}`],
  ['easy', 'Final method and class', 'What do the final keyword on a method and on a class prevent, respectively?',
    ['Overriding the method, and extending the class', 'Calling the method, and instantiating the class', 'Overloading the method, and importing the class', 'Reading the method, and serialising the class'], 0, ['final', 'inheritance']],
  ['medium', 'Initialisation order', 'What does this code print?',
    ['static, instance, ctor, instance, ctor (each on its own line)', 'instance, ctor, static, instance, ctor (each on its own line)', 'static, ctor, instance, static, ctor (each on its own line)', 'static, instance, ctor (each on its own line)'], 0, ['static', 'initialization', 'constructors'],
    `public class Main {
    static { System.out.println("static"); }
    { System.out.println("instance"); }
    Main() { System.out.println("ctor"); }
    public static void main(String[] args) {
        new Main();
        new Main();
    }
}`],
  ['medium', 'Pass by value for references', 'What does this code print?',
    ['a! a', 'a! a!', 'a a', 'a a!'], 0, ['pitfalls', 'pass-by-value', 'strings'],
    `public class Main {
    static void change(StringBuilder sb, String s) {
        sb.append("!");
        s = s + "!";
    }
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("a");
        String s = "a";
        change(sb, s);
        System.out.println(sb + " " + s);
    }
}`],
];
