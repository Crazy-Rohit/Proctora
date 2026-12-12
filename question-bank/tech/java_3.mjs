// Java: generics, enums, records, sealed types, switch, collections framework.
export default [
  ['easy', 'Purpose of generics', 'What is the main benefit of using generics such as List<String> instead of raw List?',
    ['Type errors are caught at compile time and explicit casts are avoided', 'The list runs faster because it stores primitive values instead of wrapper objects', 'The list can then hold values of any mixed type safely', 'The list becomes thread-safe'], 0, ['generics', 'basics']],
  ['medium', 'Type erasure at runtime', 'What does this code print?',
    ['true', 'false', 'It does not compile', 'It throws ClassCastException'], 0, ['generics', 'type-erasure'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass());
    }
}`],
  ['easy', 'No primitive type arguments', 'Which declaration is invalid in Java?',
    ['List<int> numbers = new ArrayList<>();', 'List<Integer> numbers = new ArrayList<>();', 'List<String> names = new ArrayList<>();', 'List<int[]> arrays = new ArrayList<>();'], 0, ['generics', 'primitives']],
  ['medium', 'Generic array creation', 'Why does the statement T[] arr = new T[10]; inside a generic class fail to compile?',
    ['Arrays need their element type at runtime, but T is erased', 'Arrays cannot be created inside any generic class at all, whatever the element type', 'T must be declared final first so that its type cannot change', 'Arrays of size 10 are not allowed for generics, only dynamic sizes'], 0, ['generics', 'type-erasure', 'arrays']],
  ['medium', 'Generics are invariant', 'What happens when this line is compiled?',
    ['Compile-time error: List<String> is not a List<Object>', 'It compiles and the list holds Strings that are viewed as Objects', 'It compiles but throws ArrayStoreException when it runs', 'It compiles with an unchecked warning only, not an error'], 0, ['generics', 'invariance'],
    `List<Object> objects = new ArrayList<String>();`],
  ['medium', 'Upper bounded wildcard', 'Given List<? extends Number> nums, which operation is allowed?',
    ['Reading an element as a Number', 'Adding an Integer', 'Adding a Double', 'Adding any Number object'], 0, ['generics', 'wildcards']],
  ['hard', 'Lower bounded wildcard', 'Given List<? super Integer> list, which statement is correct?',
    ['You can add an Integer; reads are known only as Object', 'You can add any Number but reads are guaranteed to return Integer', 'You can neither add nor read elements from such a list', 'You can add Objects of any type'], 0, ['generics', 'wildcards', 'pecs']],
  ['hard', 'Heap pollution via raw type', 'What happens when this code runs?',
    ['It compiles with a warning, then ClassCastException on the last line', 'It fails to compile at raw.add(42) because the list holds Strings', 'It throws ClassCastException immediately at raw.add(42), before any read', 'It prints 42'], 0, ['generics', 'raw-types', 'pitfalls'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<String> strs = new ArrayList<>();
        List raw = strs;
        raw.add(42);
        String s = strs.get(0);
        System.out.println(s);
    }
}`],
  ['medium', 'Bounded type parameter', 'Why is the bound in <T extends Comparable<T>> required for a method that calls a.compareTo(b) on values of type T?',
    ['Without it the compiler only knows T is an Object, which lacks compareTo', 'It makes the method run faster at runtime because the JIT can then skip casts', 'It lets T be a primitive type such as int or double', 'It forces the method to be static so T is known at class load'], 0, ['generics', 'bounded-types']],
  ['hard', 'Erasure name clash', 'What happens when this class is compiled?',
    ['Compile-time error: both methods have the same erasure', 'It compiles and the call is chosen by element type at runtime', 'It compiles and the first method is ignored', 'It compiles with a warning only'], 0, ['generics', 'type-erasure', 'overloading'],
    `import java.util.*;

public class Main {
    void f(List<String> list) { }
    void f(List<Integer> list) { }
}`],
  ['easy', 'Enum values method', 'Which method returns an array containing all constants of an enum type?',
    ['values()', 'all()', 'getConstants()', 'toArray()'], 0, ['enums', 'basics']],
  ['medium', 'Enum constructor access', 'What access does an enum constructor implicitly have?',
    ['It is private; enum constants cannot be created with new', 'It is public and callable from anywhere in the application', 'It is protected and callable from subclasses of the enum', 'Enums cannot have constructors, only static factory methods'], 0, ['enums', 'constructors']],
  ['medium', 'Enum ordinal and valueOf', 'What does this code print?',
    ['2GREEN', '3GREEN', '2 GREEN', '1GREEN'], 0, ['enums', 'ordinal'],
    `public class Main {
    enum Color { RED, GREEN, BLUE }
    public static void main(String[] args) {
        System.out.println(Color.BLUE.ordinal() + Color.valueOf("GREEN").name());
    }
}`],
  ['medium', 'Enum valueOf with unknown name', 'What does Color.valueOf("PURPLE") do when Color has no constant named PURPLE?',
    ['Throws IllegalArgumentException', 'Returns null', 'Returns the first constant', 'Throws NullPointerException'], 0, ['enums', 'exceptions']],
  ['medium', 'Enums and inheritance', 'Which statement about enums is correct?',
    ['An enum can implement interfaces but cannot extend a class', 'An enum can extend any non-final class that has a no-argument constructor', 'An enum cannot implement interfaces, since it already extends Enum', 'An enum can be extended by other enums using the extends keyword'], 0, ['enums', 'inheritance']],
  ['medium', 'EnumMap', 'What is a characteristic of java.util.EnumMap?',
    ['It is backed by an array and iterates in the order of the enum constants', 'It accepts keys from several different enum types in one and the same map', 'It allows null keys and keeps the insertion order of entries', 'It is automatically thread-safe, so no external locking is needed'], 0, ['enums', 'collections', 'enummap']],
  ['easy', 'What a record provides', 'What does the compiler generate automatically for a Java record such as record Point(int x, int y) {}?',
    ['A canonical constructor, accessors x() and y(), equals, hashCode, toString', 'Setters setX and setY for each component, so that the values can be changed later', 'A no-argument constructor only, with fields left at default values', 'A builder class for the record with one method per component'], 0, ['records', 'java16']],
  ['medium', 'Record toString', 'What does this code print?',
    ['P[x=1, y=2]', 'P{x=1, y=2}', 'Main$P@1', '(1, 2)'], 0, ['records', 'tostring'],
    `public class Main {
    record P(int x, int y) { }
    public static void main(String[] args) {
        System.out.println(new P(1, 2));
    }
}`],
  ['medium', 'Record equality', 'What does this code print?',
    ['true false', 'true true', 'false false', 'false true'], 0, ['records', 'equals'],
    `public class Main {
    record P(int x, String s) { }
    public static void main(String[] args) {
        P a = new P(1, "a");
        P b = new P(1, "a");
        System.out.println(a.equals(b) + " " + (a == b));
    }
}`],
  ['medium', 'What records may declare', 'Which of these is allowed in a record declaration?',
    ['Implementing an interface', 'Extending another class', 'An additional non-static instance field', 'A setter that reassigns a component field'], 0, ['records', 'rules']],
  ['hard', 'Compact constructor', 'In a record compact canonical constructor such as Range { if (lo > hi) throw new IllegalArgumentException(); }, how do the fields lo and hi get their values?',
    ['They are assigned automatically from the parameters at the end', 'You must write this.lo = lo; explicitly in the body of the constructor', 'They keep their default values unless a setter is called later', 'They are assigned before the body runs and cannot be changed'], 0, ['records', 'constructors']],
  ['medium', 'Purpose of sealed types', 'What does declaring an interface as sealed with a permits clause (Java 17) do?',
    ['It restricts which classes may directly implement the interface', 'It makes the interface unusable by any class outside its own package', 'It makes every implementation of the interface immutable', 'It forbids default methods in the interface and in its implementations'], 0, ['sealed', 'java17']],
  ['hard', 'Exhaustive switch over sealed type', 'In Java 21, will this switch expression compile without a default branch?',
    ['Yes, because Circle and Square are the only permitted subtypes', 'No, a pattern switch always needs a default branch to be exhaustive', 'Yes, but it throws MatchException for every call at runtime', 'No, switch expressions cannot use type patterns at all'], 0, ['sealed', 'switch', 'pattern-matching', 'java21'],
    `sealed interface Shape permits Circle, Square { }
record Circle(double r) implements Shape { }
record Square(double s) implements Shape { }

static double area(Shape sh) {
    return switch (sh) {
        case Circle c -> Math.PI * c.r() * c.r();
        case Square q -> q.s() * q.s();
    };
}`],
  ['medium', 'Switch fallthrough', 'What does this code print?',
    ['23', '2', '2d', '123'], 0, ['switch', 'fallthrough'],
    `public class Main {
    public static void main(String[] args) {
        int x = 2;
        switch (x) {
            case 1: System.out.print("1");
            case 2: System.out.print("2");
            case 3: System.out.print("3"); break;
            default: System.out.print("d");
        }
    }
}`],
  ['easy', 'Switch expression with arrows', 'What does this code print?',
    ['mid', 'weekend', 'other', 'It does not compile'], 0, ['switch', 'java14'],
    `public class Main {
    public static void main(String[] args) {
        int d = 3;
        String s = switch (d) {
            case 1, 7 -> "weekend";
            case 2, 3, 4 -> "mid";
            default -> "other";
        };
        System.out.println(s);
    }
}`],
  ['hard', 'Switch on null string', 'What happens when this code runs on Java 21?',
    ['A NullPointerException is thrown', 'It prints d', 'It prints nothing', 'It does not compile'], 0, ['switch', 'null', 'pitfalls'],
    `public class Main {
    public static void main(String[] args) {
        String s = null;
        switch (s) {
            case "a": System.out.println("a"); break;
            default: System.out.println("d");
        }
    }
}`],
  ['easy', 'var keyword', 'Which statement about var (Java 10) is correct?',
    ['It infers a local variable\'s type at compile time, so it stays statically typed', 'It makes the variable dynamically typed at runtime, as in scripting languages like JS', 'It can be used for fields and method parameters', 'It can be used without an initializer'], 0, ['var', 'java10', 'type-inference']],
  ['medium', 'Varargs with no arguments', 'For static int count(String... xs) { return xs.length; }, what does count() return?',
    ['0, because xs is an empty array', 'It throws NullPointerException', 'It does not compile', '-1'], 0, ['varargs', 'methods']],
  ['easy', 'ArrayList implementation', 'What data structure backs java.util.ArrayList?',
    ['A resizable array', 'A doubly linked list', 'A balanced tree', 'A hash table'], 0, ['collections', 'arraylist']],
  ['medium', 'ArrayList versus LinkedList access', 'Which statement about get(i) is correct?',
    ['It takes constant time in ArrayList but linear time in LinkedList', 'It takes linear time in ArrayList but constant time in LinkedList', 'It takes constant time in both', 'It takes logarithmic time in both'], 0, ['collections', 'arraylist', 'linkedlist', 'complexity']],
  ['easy', 'List versus Set', 'What is the key difference between a List and a Set?',
    ['A Set does not allow duplicate elements while a List does', 'A List is always sorted while a Set is not', 'A Set preserves insertion order while a List does not', 'A List cannot hold null values'], 0, ['collections', 'list', 'set']],
  ['easy', 'HashMap and nulls', 'Which statement about java.util.HashMap and null is correct?',
    ['It allows one null key and multiple null values', 'It allows no null key or value', 'It allows multiple null keys', 'It allows null keys but no null values'], 0, ['collections', 'hashmap', 'null']],
  ['medium', 'HashMap bucket treeification', 'Since Java 8, what can HashMap do when many keys fall into the same bucket?',
    ['Convert the bucket linked list into a balanced tree to keep lookups fast', 'Throw an exception to signal the collision', 'Overwrite the older entries', 'Switch the whole map to a TreeMap'], 0, ['collections', 'hashmap', 'internals']],
  ['medium', 'equals and hashCode contract', 'What must hold if a.equals(b) is true for two objects?',
    ['a.hashCode() == b.hashCode()', 'a == b', 'a.compareTo(b) == 1', 'a.toString() is null'], 0, ['collections', 'equals', 'hashcode']],
  ['hard', 'equals without hashCode', 'Class P overrides equals (comparing field x) but not hashCode. What does this code most likely print?',
    ['false, because the two objects almost always have different identity hash codes', 'true, because equals is used by HashSet', 'It throws an exception', 'true, because both objects have x equal to 1'], 0, ['collections', 'equals', 'hashcode', 'hashset'],
    `import java.util.*;

public class Main {
    static class P {
        final int x;
        P(int x) { this.x = x; }
        @Override public boolean equals(Object o) { return o instanceof P p && p.x == x; }
    }
    public static void main(String[] args) {
        Set<P> s = new HashSet<>();
        s.add(new P(1));
        System.out.println(s.contains(new P(1)));
    }
}`],
  ['hard', 'Mutating a hash key', 'An object whose hashCode depends on a mutable field is put into a HashMap as a key. The field is then changed. What most likely happens on map.get(sameKeyObject)?',
    ['The entry usually cannot be found, although it is still in the map', 'It returns the value as before', 'It throws ConcurrentModificationException', 'The map rehashes itself and finds the entry'], 0, ['collections', 'hashmap', 'pitfalls', 'hashcode']],
  ['medium', 'HashSet iteration order', 'Which statement about iteration order of a HashSet is correct?',
    ['It is not guaranteed and may change when the set is resized', 'It is always insertion order', 'It is always sorted by natural order', 'It is always reverse insertion order'], 0, ['collections', 'hashset', 'ordering']],
  ['easy', 'LinkedHashMap ordering', 'What does a LinkedHashMap provide that a HashMap does not?',
    ['Predictable iteration order, by default insertion order', 'Sorted keys', 'Thread-safe operations', 'Permission for duplicate keys'], 0, ['collections', 'linkedhashmap', 'ordering']],
  ['medium', 'TreeMap null key', 'What happens when this code runs?',
    ['A NullPointerException is thrown', 'It stores the entry under a null key', 'It prints nothing and ignores the entry', 'It throws ClassCastException'], 0, ['collections', 'treemap', 'null'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> m = new TreeMap<>();
        m.put(null, 1);
    }
}`],
  ['hard', 'TreeSet with custom comparator', 'What does this code print?',
    ['1', '2', '0', 'It throws an exception'], 0, ['collections', 'treeset', 'comparator'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Set<String> s = new TreeSet<>(String.CASE_INSENSITIVE_ORDER);
        s.add("a");
        s.add("A");
        System.out.println(s.size());
    }
}`],
  ['medium', 'PriorityQueue polling order', 'What does this code print?',
    ['1 3', '5 1', '3 5', '1 5'], 0, ['collections', 'priorityqueue'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Queue<Integer> pq = new PriorityQueue<>();
        pq.add(5);
        pq.add(1);
        pq.add(3);
        System.out.println(pq.poll() + " " + pq.poll());
    }
}`],
  ['hard', 'PriorityQueue toString', 'What does this code print?',
    ['[1, 5, 3]', '[1, 3, 5]', '[5, 1, 3]', '[3, 1, 5]'], 0, ['collections', 'priorityqueue', 'heap'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Queue<Integer> pq = new PriorityQueue<>();
        pq.add(5);
        pq.add(1);
        pq.add(3);
        System.out.println(pq);
    }
}`],
  ['medium', 'Max-heap with PriorityQueue', 'How do you make a PriorityQueue<Integer> return the largest element first?',
    ['Pass Collections.reverseOrder() as the comparator', 'Call the sort() method before polling', 'Use the PriorityQueue.max() factory', 'Insert elements in descending order'], 0, ['collections', 'priorityqueue', 'comparator']],
  ['medium', 'poll versus remove on empty queue', 'What do poll() and remove() do on an empty Queue?',
    ['poll() returns null, remove() throws NoSuchElementException', 'Both return null', 'Both throw NoSuchElementException', 'poll() throws an exception, remove() returns null'], 0, ['collections', 'queue']],
  ['medium', 'Stack class versus ArrayDeque', 'For a LIFO stack in new code, which choice does the Java documentation recommend over java.util.Stack?',
    ['A Deque implementation such as ArrayDeque', 'Vector', 'Hashtable', 'LinkedHashSet'], 0, ['collections', 'stack', 'deque']],
  ['hard', 'Remove during for-each quirk', 'What does this code print?',
    ['[1, 3]', 'ConcurrentModificationException', '[1, 2, 3]', '[1]'], 0, ['collections', 'iteration', 'pitfalls', 'arraylist'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> l = new ArrayList<>(List.of(1, 2, 3));
        for (Integer i : l) {
            if (i == 2) l.remove(i);
        }
        System.out.println(l);
    }
}`],
  ['medium', 'Safe removal while iterating', 'Which approach safely removes elements from an ArrayList while iterating over it?',
    ['Using Iterator.remove() or Collection.removeIf()', 'Calling list.remove() inside an enhanced for loop', 'Calling list.clear() inside the loop', 'Wrapping the loop in a try-catch for ConcurrentModificationException'], 0, ['collections', 'iteration', 'iterator']],
  ['hard', 'remove(int) versus remove(Object)', 'What does this code print?',
    ['[30]', '[20, 30]', '[10, 30]', '[]'], 0, ['collections', 'arraylist', 'overloading', 'pitfalls'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> l = new ArrayList<>(List.of(10, 20, 30));
        l.remove(1);
        l.remove(Integer.valueOf(10));
        System.out.println(l);
    }
}`],
  ['medium', 'List.of immutability', 'What happens when this code runs?',
    ['An UnsupportedOperationException is thrown', 'The list becomes [1, 2, 3]', 'It prints 3', 'It does not compile'], 0, ['collections', 'immutable', 'java9'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        List<Integer> l = List.of(1, 2);
        l.add(3);
        System.out.println(l.size());
    }
}`],
  ['medium', 'Arrays.asList is fixed-size', 'Which operation on the result of Arrays.asList("a", "b") throws an exception?',
    ['add("c")', 'set(0, "z")', 'get(1)', 'indexOf("b")'], 0, ['collections', 'arrays', 'aslist']],
  ['hard', 'Arrays.asList writes through', 'What does this code print?',
    ['z', 'a', 'null', 'It throws UnsupportedOperationException'], 0, ['collections', 'arrays', 'aslist', 'pitfalls'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        String[] arr = {"a", "b"};
        List<String> l = Arrays.asList(arr);
        l.set(0, "z");
        System.out.println(arr[0]);
    }
}`],
  ['hard', 'Arrays.asList with int array', 'What does this code print?',
    ['1', '3', '0', 'It does not compile'], 0, ['collections', 'arrays', 'aslist', 'generics', 'pitfalls'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(Arrays.asList(new int[]{1, 2, 3}).size());
    }
}`],
  ['medium', 'Unmodifiable view', 'A list is wrapped with Collections.unmodifiableList(original). What happens when the original list is later modified?',
    ['The change is visible through the wrapper, because it is only a read-only view', 'The wrapper keeps its old snapshot', 'The wrapper throws an exception on its next read', 'The original list becomes read-only too'], 0, ['collections', 'immutable', 'views']],
  ['easy', 'Comparable versus Comparator', 'What is the difference between Comparable and Comparator?',
    ['Comparable defines a natural order inside the class itself, Comparator defines an order externally', 'Comparator is implemented by the class being sorted, Comparable is passed to sort()', 'Comparable works only for Strings', 'They are two names for the same interface'], 0, ['collections', 'sorting', 'comparator']],
  ['easy', 'Collection versus Collections', 'What is the difference between Collection and Collections in java.util?',
    ['Collection is an interface, Collections is a utility class with static methods', 'Collection is a class, Collections is an interface', 'They are the same type', 'Collections is the parent interface of Collection'], 0, ['collections', 'basics']],
];
