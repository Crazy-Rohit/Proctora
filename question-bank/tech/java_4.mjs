// Java: lambdas and streams, Optional, concurrency, Java 8-21 features, common pitfalls.
export default [
  ['easy', 'LTS Java releases', 'Which set lists Java releases that are long-term support (LTS) versions?',
    ['Java 8, 11, 17 and 21', 'Java 9, 10, 12 and 13', 'Java 7, 9, 14 and 16', 'Java 8, 12, 15 and 19'], 0, ['java-versions', 'lts']],
  ['easy', 'Functional interface', 'What is a functional interface in Java?',
    ['An interface with exactly one abstract method, usable as a lambda target', 'An interface that contains only static methods', 'An interface with no methods at all', 'An interface that can only be implemented by enums'], 0, ['lambdas', 'functional-interface', 'java8']],
  ['easy', 'Predicate interface', 'Which built-in functional interface takes one argument and returns a boolean?',
    ['Predicate<T>', 'Supplier<T>', 'Consumer<T>', 'Function<T, T>'], 0, ['lambdas', 'functional-interface']],
  ['easy', 'Consumer versus Supplier', 'Which pair correctly describes Consumer<T> and Supplier<T>?',
    ['Consumer takes a value and returns nothing, Supplier takes nothing and returns a value', 'Consumer returns a value, Supplier takes a value and returns nothing', 'Both take a value and return a boolean', 'Both take no arguments and return nothing'], 0, ['lambdas', 'functional-interface']],
  ['medium', 'Effectively final capture', 'What happens when this code is compiled?',
    ['Compile-time error: local variables used in a lambda must be effectively final', 'It compiles and prints 3', 'It compiles and prints 0', 'It compiles but throws an exception at runtime'], 0, ['lambdas', 'closures', 'pitfalls'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int count = 0;
        List.of(1, 2, 3).forEach(x -> count++);
        System.out.println(count);
    }
}`],
  ['easy', 'Streams do not store data', 'Which statement about a java.util.stream.Stream is correct?',
    ['It does not store elements but describes a pipeline of operations over a source', 'It stores a copy of all elements of its source', 'It modifies its source collection in place', 'It can be traversed any number of times'], 0, ['streams', 'basics']],
  ['easy', 'Intermediate versus terminal operations', 'Which of these is a terminal stream operation?',
    ['collect', 'filter', 'map', 'sorted'], 0, ['streams', 'terminal']],
  ['medium', 'Stream cannot be reused', 'What happens when this code runs?',
    ['An IllegalStateException is thrown on the second use of the stream', 'It prints 3 twice', 'It prints 3 and then 0', 'It does not compile'], 0, ['streams', 'pitfalls'],
    `import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        Stream<Integer> s = Stream.of(1, 2, 3);
        System.out.println(s.count());
        System.out.println(s.count());
    }
}`],
  ['medium', 'filter map collect', 'What does this code print?',
    ['[4, 16, 36]', '[2, 4, 6]', '[1, 4, 9, 16, 25, 36]', '[36, 16, 4]'], 0, ['streams', 'collect'],
    `import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(
            Stream.of(1, 2, 3, 4, 5, 6)
                  .filter(n -> n % 2 == 0)
                  .map(n -> n * n)
                  .collect(Collectors.toList()));
    }
}`],
  ['easy', 'reduce with identity', 'What does this code print?',
    ['10', '24', '0', '4'], 0, ['streams', 'reduce'],
    `import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(Stream.of(1, 2, 3, 4).reduce(0, Integer::sum));
    }
}`],
  ['easy', 'IntStream range end', 'What does this code print?',
    ['10', '15', '5', '14'], 0, ['streams', 'intstream'],
    `import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(IntStream.range(1, 5).sum());
    }
}`],
  ['medium', 'toMap duplicate keys', 'What happens when this code runs?',
    ['An IllegalStateException is thrown because of the duplicate key', 'The later value silently replaces the earlier one', 'The earlier value is kept and the later one is ignored', 'It prints {a=1, a=2}'], 0, ['streams', 'collectors', 'pitfalls'],
    `import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(
            Stream.of("a", "a").collect(Collectors.toMap(s -> s, s -> 1)));
    }
}`],
  ['hard', 'Stream element-at-a-time processing', 'What does this code print?',
    ['fa then ma (each on its own line)', 'fa, fb, fc, then ma, mb, mc (each on its own line)', 'ma then fa (each on its own line)', 'Nothing, because findFirst is lazy'], 0, ['streams', 'laziness', 'short-circuit'],
    `import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        Stream.of("a", "b", "c")
              .filter(s -> { System.out.println("f" + s); return true; })
              .map(s -> { System.out.println("m" + s); return s; })
              .findFirst();
    }
}`],
  ['hard', 'allMatch on an empty stream', 'What does this code print?',
    ['true false', 'false false', 'true true', 'false true'], 0, ['streams', 'matching', 'edge-cases'],
    `import java.util.stream.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(Stream.<Integer>empty().allMatch(x -> x > 0)
            + " " + Stream.<Integer>empty().anyMatch(x -> x > 0));
    }
}`],
  ['hard', 'Parallel stream shared state', 'A parallel stream runs forEach(list::add) on a plain ArrayList to collect results. What is the problem?',
    ['ArrayList is not thread-safe, so elements may be lost or an exception may occur', 'Parallel streams cannot call forEach', 'forEach on parallel streams always preserves encounter order', 'ArrayList becomes immutable inside parallel streams'], 0, ['streams', 'parallel', 'thread-safety', 'pitfalls']],
  ['hard', 'sorted on non-Comparable elements', 'What happens when this code runs?',
    ['A ClassCastException is thrown because the elements are not Comparable', 'It prints a list of two items in creation order', 'It does not compile', 'It prints an empty list'], 0, ['streams', 'sorting', 'pitfalls'],
    `import java.util.stream.*;

public class Main {
    static class T { }
    public static void main(String[] args) {
        System.out.println(
            Stream.of(new T(), new T()).sorted().collect(Collectors.toList()));
    }
}`],
  ['easy', 'Purpose of Optional', 'What is the intended purpose of java.util.Optional?',
    ['To represent a value that may be absent, mainly as a method return type', 'To make a field automatically thread-safe', 'To replace all checked exceptions', 'To store several values of different types'], 0, ['optional', 'basics']],
  ['easy', 'Optional.of versus ofNullable', 'What does Optional.of(null) do?',
    ['Throws NullPointerException; use Optional.ofNullable for possibly null values', 'Returns an empty Optional', 'Returns an Optional containing the text "null"', 'Throws IllegalArgumentException'], 0, ['optional', 'null']],
  ['easy', 'orElseThrow without argument', 'What does optional.orElseThrow() with no argument (Java 10) throw when the Optional is empty?',
    ['NoSuchElementException', 'NullPointerException', 'IllegalStateException', 'It returns null'], 0, ['optional', 'exceptions']],
  ['hard', 'orElse evaluates eagerly', 'How many times does this code print def?',
    ['Once, because orElse evaluates its argument even when a value is present', 'Twice, once for each call', 'Zero times, because the Optional holds a value', 'Once, because orElseGet evaluates its supplier even when a value is present'], 0, ['optional', 'laziness', 'pitfalls'],
    `import java.util.*;

public class Main {
    static String def() { System.out.println("def"); return "d"; }
    public static void main(String[] args) {
        Optional<String> o = Optional.of("x");
        o.orElse(def());
        o.orElseGet(() -> def());
    }
}`],
  ['easy', 'start versus run', 'What is the difference between calling start() and run() on a Thread?',
    ['start() runs the task on a new thread, run() runs it on the calling thread', 'run() starts a new thread, start() runs on the calling thread', 'They are identical', 'start() can be called only once per JVM'], 0, ['concurrency', 'threads']],
  ['medium', 'Starting a thread twice', 'What happens when start() is called twice on the same Thread object?',
    ['The second call throws IllegalThreadStateException', 'The thread runs twice in parallel', 'The thread restarts after finishing', 'The second call is silently ignored'], 0, ['concurrency', 'threads', 'exceptions']],
  ['easy', 'Runnable versus Callable', 'What does Callable offer that Runnable does not?',
    ['It can return a result and throw checked exceptions', 'It runs faster', 'It always runs on the main thread', 'It does not need a thread to execute'], 0, ['concurrency', 'callable', 'runnable']],
  ['easy', 'Why use thread pools', 'Why use an ExecutorService thread pool instead of creating a new Thread per task?',
    ['Threads are reused and the number of concurrent threads is bounded', 'Pools make every task run in order on one core', 'Pools remove the need for synchronization', 'Tasks in pools cannot throw exceptions'], 0, ['concurrency', 'executor', 'thread-pool']],
  ['easy', 'What synchronized guarantees', 'What does the synchronized keyword provide?',
    ['Mutual exclusion on a monitor plus visibility of changes between threads', 'Faster execution of the method', 'Automatic deadlock prevention', 'Exclusive access to all objects of the class at once'], 0, ['concurrency', 'synchronized']],
  ['easy', 'What volatile guarantees', 'What does declaring a field volatile guarantee?',
    ['Writes by one thread are visible to subsequent reads by other threads', 'Compound operations such as count++ become atomic', 'The field can never be null', 'The field is stored in the thread-local stack'], 0, ['concurrency', 'volatile', 'memory-model']],
  ['hard', 'volatile and count++', 'Several threads each execute count++ many times on a shared volatile int count. What can be said about the final value?',
    ['It can be lower than expected because count++ is read-modify-write and not atomic', 'It is always exact because volatile makes writes atomic', 'It is always exact because int writes are atomic', 'It always throws an exception'], 0, ['concurrency', 'volatile', 'atomicity', 'pitfalls']],
  ['easy', 'AtomicInteger', 'Why is AtomicInteger.incrementAndGet() safe to call from many threads without synchronized?',
    ['It uses atomic hardware-level compare-and-set operations', 'It runs all calls on the main thread', 'It holds a global lock for the JVM', 'It returns a stale copy of the value'], 0, ['concurrency', 'atomic', 'cas']],
  ['easy', 'Thread join', 'What does t.join() do when called from the main thread?',
    ['It blocks the caller until thread t has finished', 'It merges the stack of t into main', 'It starts t if it is not running', 'It stops thread t immediately'], 0, ['concurrency', 'threads', 'join']],
  ['easy', 'Daemon threads', 'What happens when only daemon threads remain running?',
    ['The JVM can exit without waiting for them', 'The JVM waits for them to finish', 'The JVM converts them to user threads', 'The JVM throws an exception'], 0, ['concurrency', 'threads', 'daemon']],
  ['easy', 'BLOCKED thread state', 'Which Thread.State describes a thread waiting to acquire a monitor lock to enter a synchronized block?',
    ['BLOCKED', 'WAITING', 'TERMINATED', 'NEW'], 0, ['concurrency', 'threads', 'thread-states']],
  ['easy', 'CountDownLatch', 'What does CountDownLatch.await() do?',
    ['Blocks until the latch count has been counted down to zero', 'Resets the count to its initial value', 'Counts the number of waiting threads', 'Throws an exception if the count is above zero'], 0, ['concurrency', 'latch']],
  ['easy', 'Future.get', 'What does Future.get() do for a task that has not yet completed?',
    ['It blocks until the result is available', 'It returns null immediately', 'It cancels the task', 'It starts the task on the calling thread'], 0, ['concurrency', 'future', 'executor']],
  ['easy', 'Virtual threads', 'What are virtual threads, finalised in Java 21?',
    ['Lightweight threads scheduled by the JVM, well suited for many blocking tasks', 'Threads that run only inside the JIT compiler', 'Threads that use no stack memory at all', 'A replacement for synchronized blocks'], 0, ['concurrency', 'virtual-threads', 'java21']],
  ['medium', 'wait versus sleep', 'What is a key difference between Object.wait() and Thread.sleep()?',
    ['wait() releases the monitor it holds while waiting, sleep() does not release any lock', 'sleep() releases the monitor, wait() does not', 'Neither releases a monitor', 'Both must be called from a synchronized block'], 0, ['concurrency', 'wait-notify', 'sleep']],
  ['hard', 'Race condition on shared counter', 'Two threads each run count++ 1000 times on a shared non-volatile int without synchronization. Which statement about the final value is correct?',
    ['It is at most 2000 and may be lower because of lost updates', 'It is always exactly 2000', 'It is always exactly 1000', 'It is always greater than 2000'], 0, ['concurrency', 'race-condition', 'pitfalls']],
  ['hard', 'Double-checked locking', 'In the double-checked locking idiom for a lazy singleton, why should the instance field be volatile?',
    ['To stop another thread from seeing a partially constructed object through a reordered write', 'To make the synchronized block run faster', 'To prevent the class from being garbage collected', 'To allow the field to be null'], 0, ['concurrency', 'singleton', 'volatile', 'memory-model']],
  ['hard', 'Executor not shut down', 'A program creates Executors.newFixedThreadPool(4), submits tasks, and never calls shutdown(). What is the likely result after main finishes?',
    ['The JVM keeps running because the pool threads are non-daemon', 'The JVM exits immediately and cancels all tasks', 'The pool shuts itself down after tasks finish', 'The JVM throws an exception from main'], 0, ['concurrency', 'executor', 'pitfalls']],
  ['hard', 'join versus get on CompletableFuture', 'How do CompletableFuture.join() and get() differ when the computation fails?',
    ['join() throws the unchecked CompletionException, get() throws the checked ExecutionException', 'join() returns null on failure, get() throws', 'Both throw the same checked exception', 'join() throws a checked exception, get() throws an unchecked one'], 0, ['concurrency', 'completablefuture', 'exceptions']],
  ['hard', 'thenApply versus thenCompose', 'A function passed to thenApply returns a CompletableFuture<String>. What is the resulting type, and which method avoids it?',
    ['CompletableFuture<CompletableFuture<String>>; thenCompose flattens it', 'CompletableFuture<String>; thenCompose is not needed', 'String; thenCompose returns it', 'CompletableFuture<Void>; thenAccept flattens it'], 0, ['concurrency', 'completablefuture']],
  ['hard', 'Deadlock and lock ordering', 'Thread 1 locks A then B while thread 2 locks B then A and they block each other forever. What is the standard way to prevent this?',
    ['Always acquire the locks in the same global order in every thread', 'Make the lock fields volatile', 'Call Thread.yield() before the second lock', 'Declare both lock objects static'], 0, ['concurrency', 'deadlock', 'locks']],
  ['hard', 'Synchronized on different instances', 'A method is declared synchronized (an instance method). Two threads call it on two different objects of the same class. What happens?',
    ['Both can run at the same time, because each object has its own monitor', 'The second thread blocks until the first finishes', 'A deadlock occurs', 'An IllegalMonitorStateException is thrown'], 0, ['concurrency', 'synchronized', 'monitors']],
  ['hard', 'Interrupt status after InterruptedException', 'A thread blocked in Thread.sleep is interrupted and sleep throws InterruptedException. What is the interrupt status of the thread at that moment?',
    ['It is cleared, so it is false unless you call interrupt() again', 'It stays true', 'It is true only for daemon threads', 'It is undefined until the thread ends'], 0, ['concurrency', 'interrupt', 'pitfalls']],
  ['hard', 'ConcurrentHashMap compound actions', 'Is if (!map.containsKey(k)) map.put(k, v); atomic on a ConcurrentHashMap?',
    ['No, another thread can insert in between; use putIfAbsent instead', 'Yes, every ConcurrentHashMap call sequence is atomic', 'Yes, because containsKey locks the whole map', 'No, and ConcurrentHashMap offers no atomic alternative'], 0, ['concurrency', 'concurrenthashmap', 'atomicity']],
  ['hard', 'Iterating a synchronized list', 'Collections.synchronizedList(list) is iterated with a for-each loop while other threads modify it. What is required for safe iteration?',
    ['Manually synchronizing on the returned list for the whole iteration', 'Nothing, because every method is synchronized', 'Calling parallelStream() first', 'Wrapping the loop in a volatile variable'], 0, ['concurrency', 'collections', 'synchronized']],
  ['medium', 'HashMap put return value', 'What does this code print?',
    ['null 1', '1 2', 'null null', '1 null'], 0, ['collections', 'hashmap', 'put'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> m = new HashMap<>();
        System.out.println(m.put("k", 1) + " " + m.put("k", 2));
    }
}`],
  ['medium', 'putIfAbsent result', 'What does this code print?',
    ['1 1', '1 2', '2 2', 'null 1'], 0, ['collections', 'hashmap', 'putifabsent'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Map<String, Integer> m = new HashMap<>();
        m.put("a", 1);
        System.out.println(m.putIfAbsent("a", 2) + " " + m.get("a"));
    }
}`],
  ['medium', 'ConcurrentHashMap and nulls', 'What happens when null is used as a key or value in a ConcurrentHashMap?',
    ['A NullPointerException is thrown', 'It is stored like in HashMap', 'It is stored only as a value', 'It is stored only as a key'], 0, ['collections', 'concurrenthashmap', 'null']],
  ['hard', 'Set.of with duplicates', 'What happens when this code runs?',
    ['An IllegalArgumentException is thrown for the duplicate element', 'It prints [a]', 'It prints [a, a]', 'The second a is silently ignored'], 0, ['collections', 'immutable', 'set', 'java9'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        System.out.println(Set.of("a", "a"));
    }
}`],
  ['hard', 'HashMap resize threshold', 'A HashMap uses the default initial capacity of 16 and load factor 0.75. When does it first resize?',
    ['When the 13th entry is added, as the size exceeds 12', 'When the 16th entry is added', 'When the 17th entry is added', 'When the 12th entry is added'], 0, ['collections', 'hashmap', 'internals']],
  ['hard', 'ArrayStoreException', 'What happens when this code runs?',
    ['An ArrayStoreException is thrown', 'It compiles but prints nothing', 'It does not compile', 'A ClassCastException is thrown'], 0, ['arrays', 'covariance', 'pitfalls'],
    `public class Main {
    public static void main(String[] args) {
        Object[] objs = new String[1];
        objs[0] = 1;
    }
}`],
  ['easy', 'Array equality', 'What does this code print?',
    ['false true', 'true true', 'false false', 'true false'], 0, ['arrays', 'equals'],
    `import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] a = {1, 2};
        int[] b = {1, 2};
        System.out.println(a.equals(b) + " " + Arrays.equals(a, b));
    }
}`],
  ['easy', 'equals with null', 'What must x.equals(null) return, according to the general equals contract, when x is a non-null reference?',
    ['false', 'true', 'null', 'It throws NullPointerException'], 0, ['equals', 'contract', 'null']],
  ['hard', 'Assignment with post-increment', 'What does this code print?',
    ['5', '6', '0', '4'], 0, ['pitfalls', 'operators', 'increment'],
    `public class Main {
    public static void main(String[] args) {
        int i = 5;
        i = i++;
        System.out.println(i);
    }
}`],
  ['hard', 'Pre and post increment together', 'What does this code print?',
    ['4 3', '3 3', '4 2', '3 2'], 0, ['pitfalls', 'operators', 'increment'],
    `public class Main {
    public static void main(String[] args) {
        int a = 1;
        int r = a++ + ++a;
        System.out.println(r + " " + a);
    }
}`],
  ['hard', 'Math.abs of MIN_VALUE', 'What does this code print?',
    ['-2147483648', '2147483648', '2147483647', 'It throws ArithmeticException'], 0, ['pitfalls', 'overflow', 'math'],
    `public class Main {
    public static void main(String[] args) {
        System.out.println(Math.abs(Integer.MIN_VALUE));
    }
}`],
  ['hard', 'Math.round of halves', 'What does this code print?',
    ['3 -2', '3 -3', '2 -2', '2 -3'], 0, ['pitfalls', 'math', 'rounding'],
    `public class Main {
    public static void main(String[] args) {
        System.out.println(Math.round(2.5) + " " + Math.round(-2.5));
    }
}`],
  ['hard', 'Overflow before widening', 'What does this code print?',
    ['-727379968', '1000000000000', '0', 'It does not compile'], 0, ['pitfalls', 'overflow', 'type-conversion'],
    `public class Main {
    public static void main(String[] args) {
        long big = 1000000 * 1000000;
        System.out.println(big);
    }
}`],
  ['medium', 'Short-circuit evaluation', 'What does this code print?',
    ['2 false true', '4 false true', '2 true false', '3 false true'], 0, ['operators', 'short-circuit'],
    `public class Main {
    public static void main(String[] args) {
        int x = 0;
        boolean a = (x++ > 0) && (x++ > 0);
        boolean b = (x++ > 0) || (x++ > 0);
        System.out.println(x + " " + a + " " + b);
    }
}`],
  ['easy', 'Null-safe string comparison', 'Why is "abc".equals(s) often preferred over s.equals("abc") when s may be null?',
    ['It returns false instead of throwing NullPointerException when s is null', 'It compares by identity, which is faster', 'It ignores case differences', 'It avoids creating the String literal'], 0, ['strings', 'equals', 'null']],
];
