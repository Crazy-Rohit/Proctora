// Java: OOP, interfaces, exceptions, generics, enums, records, sealed types, switch.
export default [
  ['easy', 'Core OOP principles', 'Which of the following is one of the four core principles of object-oriented programming?',
    ['Encapsulation', 'Serialization', 'Reflection', 'Autoboxing'], 0, ['oop', 'basics']],
  ['easy', 'Single class inheritance', 'How many direct superclasses can a Java class extend?',
    ['Exactly one (at most one explicit superclass)', 'Any number, separated by commas in the extends clause', 'Two at most, one concrete and one abstract class', 'None, only interfaces can be extended by a class'], 0, ['oop', 'inheritance']],
  ['easy', 'Implementing many interfaces', 'Which statement about a Java class and interfaces is correct?',
    ['A class can implement several interfaces at once', 'A class can implement only one interface', 'A class must implement at least one interface', 'A class can implement interfaces only if it is abstract'], 0, ['oop', 'interfaces']],
  ['easy', 'Instantiating abstract classes', 'What happens if you try to create an instance of an abstract class with new?',
    ['The code does not compile', 'It compiles and creates an empty object', 'It compiles but throws an exception at runtime', 'It creates an instance of the first subclass found'], 0, ['oop', 'abstract-class']],
  ['easy', 'Constructor declaration', 'Which statement about a Java constructor is correct?',
    ['It has the same name as the class and no return type', 'It must be declared static so it runs before any object exists', 'It returns the newly created object explicitly with a return statement', 'It must be declared public, otherwise the class cannot be used'], 0, ['oop', 'constructors']],
  ['easy', 'Object as the root class', 'Which class is the implicit superclass of every Java class that does not declare an explicit one?',
    ['java.lang.Object', 'java.lang.Class', 'java.lang.System', 'java.lang.Number'], 0, ['oop', 'object']],
  ['easy', 'Override annotation', 'What is the effect of the @Override annotation on a method?',
    ['The compiler errors if the method overrides nothing from a supertype', 'It makes the method run faster because the JVM skips virtual dispatch', 'It makes the method final so that subclasses cannot override it', 'It allows the method to change its parameter types freely'], 0, ['oop', 'annotations', 'overriding']],
  ['medium', 'Overloading versus overriding', 'Which statement about overloading and overriding is correct?',
    ['Overloads are resolved at compile time by static argument types, overrides at runtime', 'Overloads are chosen at runtime by the actual argument objects, overrides at compile time', 'Both are always resolved at runtime using the dynamic type of the object', 'Both are always resolved at compile time using the declared types only'], 0, ['oop', 'overloading', 'overriding', 'polymorphism']],
  ['medium', 'Overload resolution with null', 'What does this code print on its three lines?',
    ['Object, String, String', 'Object, String, Object', 'String, String, String', 'It does not compile'], 0, ['overloading', 'polymorphism'],
    `public class Main {
    static void f(Object o) { System.out.println("Object"); }
    static void f(String s) { System.out.println("String"); }
    public static void main(String[] args) {
        Object o = "hi";
        f(o);
        f("hi");
        f(null);
    }
}`],
  ['hard', 'Widening beats boxing', 'What does this code print?',
    ['long', 'Integer', 'Object', 'It does not compile because the call is ambiguous'], 0, ['overloading', 'autoboxing', 'type-conversion'],
    `public class Main {
    static void f(long x) { System.out.println("long"); }
    static void f(Integer x) { System.out.println("Integer"); }
    static void f(Object x) { System.out.println("Object"); }
    public static void main(String[] args) {
        f(5);
    }
}`],
  ['medium', 'Varargs versus fixed arity', 'What does this code print?',
    ['fixed', 'varargs', 'It does not compile because the call is ambiguous', 'It throws an exception'], 0, ['overloading', 'varargs'],
    `public class Main {
    static void f(int... xs) { System.out.println("varargs"); }
    static void f(int a, int b) { System.out.println("fixed"); }
    public static void main(String[] args) {
        f(1, 2);
    }
}`],
  ['hard', 'Fields are not polymorphic', 'What does this code print?',
    ['AB', 'BB', 'AA', 'BA'], 0, ['polymorphism', 'inheritance', 'fields'],
    `public class Main {
    static class A { String n = "A"; String get() { return n; } }
    static class B extends A { String n = "B"; String get() { return n; } }
    public static void main(String[] args) {
        A x = new B();
        System.out.println(x.n + x.get());
    }
}`],
  ['hard', 'Private methods are not overridden', 'What does this code print?',
    ['A', 'B', 'It does not compile', 'It throws an exception'], 0, ['polymorphism', 'inheritance', 'private'],
    `public class Main {
    static class A {
        private void m() { System.out.println("A"); }
        void call() { m(); }
    }
    static class B extends A {
        void m() { System.out.println("B"); }
    }
    public static void main(String[] args) {
        new B().call();
    }
}`],
  ['hard', 'Overridable call in constructor', 'What does this code print?',
    ['C0', 'C5', 'P', 'It throws NullPointerException'], 0, ['constructors', 'initialization', 'polymorphism', 'pitfalls'],
    `public class Main {
    static class P {
        P() { init(); }
        void init() { System.out.println("P"); }
    }
    static class C extends P {
        int v = 5;
        void init() { System.out.println("C" + v); }
    }
    public static void main(String[] args) {
        new C();
    }
}`],
  ['medium', 'Abstract class versus interface state', 'Which capability does an abstract class have that an interface does not?',
    ['It can declare instance fields that hold per-object state', 'It can declare abstract methods that subclasses must implement', 'It can be extended or implemented by other types in other packages', 'It can contain static methods with a body of their own'], 0, ['oop', 'abstract-class', 'interfaces']],
  ['easy', 'Interface fields are constants', 'What modifiers does a field declared in an interface implicitly have?',
    ['public static final', 'private static final', 'protected static final', 'public volatile static'], 0, ['interfaces', 'constants']],
  ['medium', 'Abstract class constructors', 'Which statement about abstract class constructors is correct?',
    ['It can have constructors, which run when a concrete subclass is instantiated', 'An abstract class cannot declare any constructor of its own', 'Its constructor runs only if new is applied to the abstract class', 'Constructors of abstract classes must always be declared static'], 0, ['oop', 'abstract-class', 'constructors']],
  ['medium', 'Purpose of default methods', 'Why were default methods added to interfaces in Java 8?',
    ['To extend existing interfaces without breaking their implementations', 'To allow interfaces to hold instance fields with their own state', 'To make interfaces directly instantiable with the new keyword in Java 8', 'To replace abstract classes entirely in all new code'], 0, ['interfaces', 'default-methods', 'java8']],
  ['hard', 'Conflicting default methods', 'Interfaces A and B both declare a default method hello() with the same signature. Class C implements both and does not declare hello(). What happens?',
    ['Compile error unless C overrides hello(), e.g. calling A.super.hello()', 'C silently uses the method of whichever interface is listed first', 'C silently uses the default method of the interface that was compiled last', 'It compiles, but calling hello() throws an exception at runtime'], 0, ['interfaces', 'default-methods', 'diamond']],
  ['medium', 'Class wins over default method', 'What does this code print?',
    ['P', 'I', 'It does not compile', 'It throws an exception'], 0, ['interfaces', 'default-methods', 'inheritance'],
    `public class Main {
    interface I { default String hi() { return "I"; } }
    static class P { public String hi() { return "P"; } }
    static class C extends P implements I { }
    public static void main(String[] args) {
        System.out.println(new C().hi());
    }
}`],
  ['medium', 'Calling interface static methods', 'An interface Tools declares a static method util(). How can it be called?',
    ['As Tools.util(), through the interface name', 'Through any instance of an implementing class', 'As ImplClass.util() through an implementing class', 'Only from within default methods of Tools'], 0, ['interfaces', 'static']],
  ['medium', 'Private interface methods', 'Since Java 9, what can private methods in an interface be used for?',
    ['Sharing code between the default or static methods of one interface', 'Letting implementing classes override them with their own implementation', 'Making the interface instantiable inside its own package', 'Hiding the interface from classes in other packages'], 0, ['interfaces', 'java9']],
  ['medium', 'Implicit super call', 'Superclass P declares only the constructor P(int x). Subclass C declares a constructor with no explicit super(...) or this(...) call. What happens?',
    ['Compile error: the implicit super() finds no no-argument constructor', 'It compiles and passes the default value 0 to the constructor of P', 'It compiles and P is simply not constructed at all for this object', 'It compiles, but fails at runtime with a NoSuchMethodError'], 0, ['constructors', 'inheritance']],
  ['medium', 'Covariant return types', 'An overriding method in a subclass declares a return type that is a subtype of the overridden method return type. Is this allowed?',
    ['Yes, covariant return types are allowed for reference types', 'No, the return types must be identical in the overriding method', 'Only for primitive return types, never for reference types', 'Only if the overriding method is also declared static'], 0, ['overriding', 'inheritance']],
  ['medium', 'Inner class outer reference', 'What is true of a non-static inner class compared with a static nested class?',
    ['Each inner instance keeps an implicit reference to its outer instance', 'It can always be instantiated without any enclosing outer instance existing', 'It cannot access fields of the outer class, even public ones', 'It must be declared public to be used outside the outer class'], 0, ['oop', 'inner-class', 'nested']],
  ['medium', 'ClassCastException', 'What happens when this code runs?',
    ['A ClassCastException is thrown at runtime', 'It prints 0 after a silent conversion', 'It does not compile because of the cast', 'It prints null after an unchecked cast'], 0, ['casting', 'exceptions'],
    `public class Main {
    public static void main(String[] args) {
        Object o = "text";
        Integer i = (Integer) o;
        System.out.println(i);
    }
}`],
  ['medium', 'instanceof with null', 'What does this code print?',
    ['false', 'true', 'null', 'It throws NullPointerException'], 0, ['instanceof', 'null'],
    `public class Main {
    public static void main(String[] args) {
        Object o = null;
        System.out.println(o instanceof Object);
    }
}`],
  ['medium', 'Pattern matching for instanceof', 'What does pattern matching for instanceof (Java 16) allow?',
    ['Testing a type and binding a variable at once: o instanceof String s', 'Matching strings against regular expressions inside an instanceof test', 'Overloading the instanceof operator for user-defined types', 'Casting objects without any runtime check of the actual type'], 0, ['instanceof', 'java16', 'pattern-matching']],
  ['easy', 'Checked exceptions', 'What is a checked exception in Java?',
    ['One the compiler forces you to catch or declare with throws', 'An exception that is thrown only at compile time, never at runtime', 'An exception that cannot be caught by any catch block', 'Any exception that is thrown by the JVM itself rather than by user code'], 0, ['exceptions', 'checked']],
  ['easy', 'Unchecked exception example', 'Which of these is an unchecked exception?',
    ['NullPointerException', 'IOException', 'SQLException', 'InterruptedException'], 0, ['exceptions', 'unchecked']],
  ['easy', 'NumberFormatException', 'What does Integer.parseInt("abc") do?',
    ['Throws an unchecked NumberFormatException', 'Returns 0 because the text cannot be parsed', 'Returns -1 to signal that parsing has failed', 'Throws a checked IOException that must be caught or declared'], 0, ['exceptions', 'wrappers']],
  ['medium', 'Error versus Exception', 'Which statement about java.lang.Error is correct?',
    ['It signals serious JVM-level problems such as OutOfMemoryError that apps rarely handle', 'It is a checked exception, so every method that may cause it must either catch or declare it', 'It is thrown only by user code and never by the JVM itself', 'It is the superclass of RuntimeException and of all unchecked exceptions'], 0, ['exceptions', 'error']],
  ['medium', 'finally runs after return', 'What does this code print?',
    ['F then 1 (on two lines)', '1 then F (on two lines)', 'Only 1', 'Only F'], 0, ['exceptions', 'finally'],
    `public class Main {
    static int f() {
        try { return 1; }
        finally { System.out.println("F"); }
    }
    public static void main(String[] args) {
        System.out.println(f());
    }
}`],
  ['hard', 'return inside finally', 'What does this code print?',
    ['2', '1', 'It does not compile', 'It throws an exception'], 0, ['exceptions', 'finally', 'pitfalls'],
    `public class Main {
    @SuppressWarnings("finally")
    static int f() {
        try { return 1; }
        finally { return 2; }
    }
    public static void main(String[] args) {
        System.out.println(f());
    }
}`],
  ['hard', 'finally modifies returned local', 'What does this code print?',
    ['1', '2', '3', 'It does not compile'], 0, ['exceptions', 'finally', 'pitfalls'],
    `public class Main {
    static int f() {
        int x = 1;
        try { return x; }
        finally { x = 2; }
    }
    public static void main(String[] args) {
        System.out.println(f());
    }
}`],
  ['hard', 'Exception thrown from finally', 'What happens when this code runs?',
    ['A RuntimeException with message B propagates and A is lost', 'A RuntimeException with message A propagates, and B is never thrown', 'Both messages are printed and the program continues normally', 'It does not compile because finally cannot throw an exception'], 0, ['exceptions', 'finally', 'pitfalls'],
    `public class Main {
    public static void main(String[] args) {
        try {
            throw new RuntimeException("A");
        } finally {
            throw new RuntimeException("B");
        }
    }
}`],
  ['medium', 'try catch finally order', 'What does this code print?',
    ['TCFE', 'TFCE', 'TCF', 'TE'], 0, ['exceptions', 'finally'],
    `public class Main {
    public static void main(String[] args) {
        try {
            System.out.print("T");
            throw new RuntimeException();
        } catch (RuntimeException e) {
            System.out.print("C");
        } finally {
            System.out.print("F");
        }
        System.out.print("E");
    }
}`],
  ['medium', 'Catch order', 'What happens if a catch block for Exception is placed before a catch block for IOException in the same try statement?',
    ['Compile error because the second catch is unreachable', 'It compiles and the IOException block runs first for I/O errors', 'It compiles and both blocks run one after the other', 'It compiles but throws an error at runtime when the catch is reached'], 0, ['exceptions', 'catch']],
  ['medium', 'Multi-catch rules', 'Which multi-catch clause is valid in Java 7 and later?',
    ['catch (IOException | SQLException e)', 'catch (IOException || SQLException e)', 'catch (IOException | FileNotFoundException e)', 'catch (IOException & SQLException e)'], 0, ['exceptions', 'multi-catch']],
  ['medium', 'try-with-resources order', 'What does this code print?',
    ['open A, open B, body, close B, close A (each on its own line)', 'open A, open B, body, close A, close B (each on its own line)', 'open A, body, close A, open B, close B (each on its own line)', 'body, open A, open B, close B, close A (each on its own line)'], 0, ['exceptions', 'try-with-resources', 'autocloseable'],
    `public class Main {
    static class R implements AutoCloseable {
        final String n;
        R(String n) { this.n = n; System.out.println("open " + n); }
        public void close() { System.out.println("close " + n); }
    }
    public static void main(String[] args) {
        try (R a = new R("A"); R b = new R("B")) {
            System.out.println("body");
        }
    }
}`],
  ['hard', 'Resources close before catch', 'What does this code print?',
    ['close, catch, finally (each on its own line)', 'catch, close, finally (each on its own line)', 'catch, finally, close (each on its own line)', 'close, finally, catch (each on its own line)'], 0, ['exceptions', 'try-with-resources', 'finally'],
    `public class Main {
    static class R implements AutoCloseable {
        public void close() { System.out.println("close"); }
    }
    public static void main(String[] args) {
        try (R r = new R()) {
            throw new RuntimeException();
        } catch (RuntimeException e) {
            System.out.println("catch");
        } finally {
            System.out.println("finally");
        }
    }
}`],
  ['hard', 'Suppressed exceptions', 'In a try-with-resources block, both the body and the close() method throw exceptions. Which one propagates, and what happens to the other?',
    ['The body exception propagates; the close exception is added as a suppressed one', 'The close exception propagates and the body exception is lost entirely', 'Both are thrown together and wrapped in a single combined exception', 'The first one thrown propagates and the second is silently discarded with no trace'], 0, ['exceptions', 'try-with-resources', 'suppressed']],
  ['medium', 'Custom checked exception', 'How do you define a custom checked exception class?',
    ['Extend Exception but not RuntimeException', 'Extend RuntimeException, which also makes it checked', 'Extend Error so that the compiler checks it', 'Implement the Throwable interface directly in your own class'], 0, ['exceptions', 'custom', 'checked']],
  ['hard', 'Overriding and checked exceptions', 'A superclass method declares throws IOException. What may an overriding method in a subclass declare?',
    ['IOException, a narrower subclass, or no checked exception', 'Any checked exception, including the broader class Exception', 'Only the identical IOException and nothing narrower or broader', 'It must declare Exception because overriding methods must be broader'], 0, ['exceptions', 'overriding', 'checked']],
  ['hard', 'Failure in static initializer', 'A static initializer block of a class throws an unchecked exception when the class is first used. What does the caller see?',
    ['An ExceptionInInitializerError', 'The original exception unchanged, then the class loads normally', 'A silent ignore and the class loads with default values', 'A StackOverflowError'], 0, ['exceptions', 'initialization', 'errors']],
];
