// OOP & Design Patterns - part 3: creational and structural patterns
export default [
  // ---------- easy ----------
  ['easy', 'Singleton intent', 'What is the intent of the Singleton pattern?',
    ["Ensure a class has one instance and provide a global access point to it", "Create families of related objects without naming their concrete classes", 'Copy existing objects instead of building new ones from scratch', 'Let subclasses decide which class to instantiate'], 0, ['singleton', 'creational']],
  ['easy', 'Factory method intent', 'What is the intent of the Factory Method pattern?',
    ["Define an interface for creating an object, letting subclasses choose the class to instantiate", 'Ensure exactly one instance of a class exists', 'Wrap an object to add behaviour dynamically', "Provide a simplified, unified interface to a complex subsystem so clients need not know its parts"], 0, ['factory-method', 'creational']],
  ['easy', 'Abstract factory intent', 'What does the Abstract Factory pattern provide?',
    ["An interface for creating families of related objects without naming their concrete classes", 'A way to build one complex object step by step', 'A tree structure of part-whole objects', "A stand-in object that controls access to another object and forwards requests to it lazily"], 0, ['abstract-factory', 'creational']],
  ['easy', 'Builder intent', 'What problem does the Builder pattern mainly solve?',
    ['Constructing complex objects step by step, avoiding constructors with many parameters', "Sharing one instance of an object across the whole program through a global access point", 'Converting one interface into another', "Notifying many dependent objects automatically when the state of one object changes"], 0, ['builder', 'creational']],
  ['easy', 'Prototype intent', 'How does the Prototype pattern create new objects?',
    ['By cloning an existing object instance', 'By calling a static factory with a string key only', 'By subclassing a builder', 'By reading all fields from a configuration file'], 0, ['prototype', 'creational']],
  ['easy', 'Adapter intent', 'What is the intent of the Adapter pattern?',
    ['Convert the interface of a class into another interface that clients expect', "Add new responsibilities to an individual object at runtime by wrapping it", "Separate an abstraction from its implementation so each can vary independently", 'Share common state between many small objects'], 0, ['adapter', 'structural']],
  ['easy', 'Decorator intent', 'What is the intent of the Decorator pattern?',
    ["Attach extra responsibilities to an object dynamically without changing its class", 'Hide a complex subsystem behind one class', 'Make two incompatible interfaces work together', "Ensure only one instance of an object exists and provide a global access point to it"], 0, ['decorator', 'structural']],
  ['easy', 'Facade intent', 'What does a Facade provide?',
    ['A simple, unified interface to a set of interfaces in a subsystem', 'A way to clone objects cheaply', 'A mechanism for undoing operations', "A family of interchangeable algorithms that can be swapped at runtime"], 0, ['facade', 'structural']],
  ['easy', 'Proxy intent', 'What is the Proxy pattern?',
    ['A surrogate that controls access to another object while sharing its interface', "A class that converts one interface into another that existing clients can use directly", 'A tree of objects treated uniformly', 'A builder that assembles an object in steps'], 0, ['proxy', 'structural']],
  ['easy', 'Composite intent', 'What does the Composite pattern allow?',
    ["Treating single objects and groups of objects uniformly through a common interface", 'Creating objects without knowing their class', "Observing changes in one object from many other objects through a subscription list", 'Wrapping a legacy API with a modern one'], 0, ['composite', 'structural']],
  ['easy', 'Bridge intent', 'What is the intent of the Bridge pattern?',
    ['Decouple an abstraction from its implementation so the two can vary independently', "Provide a surrogate for another object, for example to lazy-load an expensive resource", 'Compose objects into tree structures', 'Create one object from many parts'], 0, ['bridge', 'structural']],
  ['easy', 'Singleton constructor', 'Which technique is typically used so that other classes cannot create additional Singleton instances?',
    ['Make the constructor private and expose a static accessor', 'Make all methods abstract', 'Declare the class as an interface', "Mark every field as public so the single instance is reachable by everyone"], 0, ['singleton', 'creational']],
  ['easy', 'Pattern category adapter', 'Into which GoF category does the Adapter pattern fall?',
    ['Structural', 'Creational', 'Behavioural', 'Concurrency'], 0, ['gof', 'adapter', 'categories']],
  ['easy', 'Telescoping constructor', 'A class has a constructor taking eight parameters, most optional, and callers often pass `null` for several. Which pattern is the standard remedy?',
    ['Builder', 'Singleton', 'Facade', 'Proxy'], 0, ['builder', 'refactoring']],
  ['easy', 'Java IO decorator', 'In Java, `new BufferedReader(new InputStreamReader(System.in))` wraps one reader inside another to add buffering. Which pattern is this?',
    ['Decorator', 'Singleton', 'Prototype', 'Abstract Factory'], 0, ['decorator', 'java']],
  ['easy', 'Composite shared interface', 'In the Composite pattern, what do the leaf and the composite share?',
    ['A common component interface', 'The same internal list of children', 'A private constructor', 'The same concrete class'], 0, ['composite', 'structural']],

  // ---------- medium ----------
  ['medium', 'Which pattern wrapper', 'Which pattern does the `LegacyPrinterAdapter` class represent?',
    ['Adapter', 'Decorator', 'Facade', 'Composite'], 0, ['adapter', 'structural'],
    `interface Printer { void print(String text); }

class LegacyPrinter {
  void printLines(String[] lines) { /* old API */ }
}

class LegacyPrinterAdapter implements Printer {
  private final LegacyPrinter legacy;
  LegacyPrinterAdapter(LegacyPrinter l) { this.legacy = l; }
  public void print(String text) {
    legacy.printLines(text.split("\\n"));
  }
}`],
  ['medium', 'Lazy singleton code', 'Which pattern is implemented, and what is a weakness of this exact version in a multi-threaded program?',
    ['Singleton; two threads can both see null and create two instances', "Factory Method; the subclasses that choose the product are missing", "Prototype; the object is never cloned, so changes leak between callers", 'Builder; the fields are never set'], 0, ['singleton', 'thread-safety'],
    `class Registry {
  private static Registry instance;
  private Registry() {}
  static Registry getInstance() {
    if (instance == null) {
      instance = new Registry();
    }
    return instance;
  }
}`],
  ['medium', 'Simple factory code', 'Which statement describes `ShapeFactory.create`?',
    ["A simple factory: one place that builds a concrete class chosen by a key", "An Abstract Factory because it contains a switch over several product types", 'A Singleton because it is static', 'A Decorator because it returns a `Shape`'], 0, ['factory', 'creational'],
    `class ShapeFactory {
  static Shape create(String kind) {
    switch (kind) {
      case "circle": return new Circle();
      case "square": return new Square();
      default: throw new IllegalArgumentException(kind);
    }
  }
}`],
  ['medium', 'Abstract factory code', 'Which pattern do `WinFactory` and `MacFactory` demonstrate?',
    ['Abstract Factory: each factory creates a consistent family of related products', 'Builder: each factory assembles one product in stages', "Bridge: each factory separates an abstraction from its implementation hierarchy", 'Flyweight: each factory shares a pool of buttons'], 0, ['abstract-factory', 'creational'],
    `interface GuiFactory {
  Button createButton();
  Checkbox createCheckbox();
}
class WinFactory implements GuiFactory {
  public Button createButton()     { return new WinButton(); }
  public Checkbox createCheckbox() { return new WinCheckbox(); }
}
class MacFactory implements GuiFactory {
  public Button createButton()     { return new MacButton(); }
  public Checkbox createCheckbox() { return new MacCheckbox(); }
}`],
  ['medium', 'Fluent builder code', 'Which pattern does this usage show?',
    ['Builder', 'Prototype', 'Facade', 'Adapter'], 0, ['builder', 'creational'],
    `Pizza p = new Pizza.Builder("large")
    .cheese(true)
    .pepperoni(true)
    .olives(false)
    .build();`],
  ['medium', 'Lazy proxy code', 'Which pattern is `LazyImage`, and what is its purpose?',
    ["Virtual Proxy: it delays the expensive load until the image is drawn", "Adapter: it converts the image to a different file format when it is drawn", 'Decorator: it adds a border around the image', 'Composite: it groups many images together'], 0, ['proxy', 'structural'],
    `class LazyImage implements Image {
  private RealImage real;
  private final String path;
  LazyImage(String path) { this.path = path; }
  public void draw() {
    if (real == null) real = new RealImage(path);   // loads from disk
    real.draw();
  }
}`],
  ['medium', 'Decorator code', 'Which pattern is shown by `MilkDecorator`?',
    ['Decorator', 'Proxy', 'Bridge', 'Singleton'], 0, ['decorator', 'structural'],
    `interface Coffee { double cost(); }
class Espresso implements Coffee { public double cost() { return 2.0; } }

class MilkDecorator implements Coffee {
  private final Coffee inner;
  MilkDecorator(Coffee inner) { this.inner = inner; }
  public double cost() { return inner.cost() + 0.5; }
}

Coffee c = new MilkDecorator(new Espresso());`],
  ['medium', 'Facade code', 'Which pattern is `HomeTheaterFacade`?',
    ['Facade', 'Adapter', 'Mediator', 'Template Method'], 0, ['facade', 'structural'],
    `class HomeTheaterFacade {
  private final Amplifier amp; private final Projector proj; private final Lights lights;
  void watchMovie(String title) {
    lights.dim(10);
    proj.on();
    amp.on();
    amp.setVolume(5);
    proj.play(title);
  }
}`],
  ['medium', 'Composite code', 'Which pattern is shown, and what makes it work?',
    ['Composite: `Folder` and `File` share the `Entry` interface so `size()` works recursively over a tree', "Decorator: `Folder` adds new behaviour to every `File` that it wraps", "Proxy: `Folder` controls access to `File` and loads it lazily", "Flyweight: `Folder` shares the same `File` object between all entries"], 0, ['composite', 'structural'],
    `interface Entry { long size(); }
class File implements Entry {
  long bytes;
  public long size() { return bytes; }
}
class Folder implements Entry {
  List<Entry> items = new ArrayList<>();
  public long size() {
    long total = 0;
    for (Entry e : items) total += e.size();
    return total;
  }
}`],
  ['medium', 'Bridge code', 'Which pattern separates the shape hierarchy from the rendering hierarchy in this design?',
    ['Bridge', 'Adapter', 'Proxy', 'Prototype'], 0, ['bridge', 'structural'],
    `interface Renderer { void drawCircle(double r); }
class VectorRenderer implements Renderer { /* ... */ }
class RasterRenderer implements Renderer { /* ... */ }

abstract class Shape {
  protected final Renderer renderer;
  Shape(Renderer r) { this.renderer = r; }
  abstract void draw();
}
class Circle extends Shape {
  double radius;
  Circle(Renderer r, double radius) { super(r); this.radius = radius; }
  void draw() { renderer.drawCircle(radius); }
}`],
  ['medium', 'Factory method versus abstract factory', 'What is a key difference between Factory Method and Abstract Factory?',
    ["Factory Method creates one product through inheritance; Abstract Factory creates families of related products through a factory object", 'Factory Method creates families of products, while Abstract Factory creates one product', 'Factory Method is behavioural, while Abstract Factory is structural', 'They are the same pattern with different names'], 0, ['factory-method', 'abstract-factory', 'comparison']],
  ['medium', 'Decorator versus proxy', 'Both Decorator and Proxy wrap an object behind the same interface. How do their intents differ?',
    ["Decorator adds responsibilities, while Proxy controls access (laziness, security, remoting)", "Decorator hides the wrapped object from clients, while Proxy exposes it to clients directly", 'Decorator is creational, while Proxy is behavioural', 'Decorator changes the interface, while Proxy keeps it'], 0, ['decorator', 'proxy', 'comparison']],
  ['medium', 'Adapter versus facade', 'How does an Adapter differ from a Facade?',
    ["An Adapter makes an existing interface match what the client expects; a Facade defines a new simpler interface over many classes", 'An Adapter always wraps many classes, while a Facade wraps exactly one', "An Adapter creates new objects on demand, while a Facade destroys them after use", "An Adapter adds new state to the wrapped class, while a Facade is stateless by definition"], 0, ['adapter', 'facade', 'comparison']],
  ['medium', 'Bridge versus adapter timing', 'How do Bridge and Adapter typically differ in when they are applied?',
    ["Bridge is designed up front so abstraction and implementation can vary; Adapter is applied afterwards to make existing incompatible classes work together", 'Adapter is designed up front, while Bridge is applied only to legacy code', 'Bridge is used only with inheritance, while Adapter is used only with generics', 'They are applied at the same time and solve the same problem'], 0, ['bridge', 'adapter', 'comparison']],
  ['medium', 'Shallow clone pitfall', 'What is the risk when a Prototype `clone()` performs only a shallow copy of an object that holds a mutable list?',
    ['The clone and the original share the same list, so changes to one appear in the other', "The clone loses all of its primitive fields, since only references are copied", "The clone cannot be passed to methods that expect the original type", "The original object is destroyed as soon as the cloning has finished"], 0, ['prototype', 'cloning']],
  ['medium', 'Subclass explosion fix', 'A coffee shop models `EspressoWithMilk`, `EspressoWithSugar`, `EspressoWithMilkAndSugar` and so on as separate subclasses. Which pattern avoids this class explosion?',
    ['Decorator', 'Singleton', 'Adapter', 'Prototype'], 0, ['decorator', 'inheritance']],
  ['medium', 'Proxy types', 'A proxy that checks the caller\'s permissions before forwarding a call to the real object is known as which kind of proxy?',
    ['Protection proxy', 'Virtual proxy', 'Remote proxy', "Caching proxy, which stores the results of earlier calls"], 0, ['proxy', 'structural']],
  ['medium', 'Builder versus factory', 'When is Builder a better choice than a simple factory method?',
    ["When an object has many optional parts and must be built in stages into a validated result", "When the object has exactly one required field and everything else is fixed", "When only one instance of the class may ever exist in the program", "When the class is an interface with one method and no fields at all"], 0, ['builder', 'factory', 'comparison']],
  ['medium', 'Composite transparency trade-off', 'In Composite, should `add(child)` be declared on the common interface (transparency) or only on the composite class (safety)? What is the trade-off?',
    ['Declaring it on the common interface lets clients treat all nodes uniformly but forces leaves to reject or ignore the call', 'Declaring it on the interface is always safer and has no costs', 'Declaring it only on the composite removes the need for a common interface', 'The choice only affects performance, never design'], 0, ['composite', 'trade-offs']],

  // ---------- hard ----------
  ['hard', 'Double-checked locking', 'In Java, why must the `instance` field be `volatile` in a double-checked locking Singleton?',
    ['Without it, another thread may observe a partially constructed object because of instruction reordering', "Without it, the synchronized block never releases its lock after the first call", "Without it, the constructor runs twice even on the same thread", "Without it, the field cannot hold a reference type in the JVM"], 0, ['singleton', 'thread-safety', 'java']],
  ['hard', 'Enum singleton', 'Why is a single-element `enum` often recommended for implementing a Singleton in Java?',
    ["The JVM guarantees one instance, and it resists reflection and serialization attacks that create extras", "Enums are always lazily loaded on first use of the program, never earlier", 'Enums can extend any class so the Singleton can inherit freely', "Enums are the only way to hide a constructor in Java, so they are required"], 0, ['singleton', 'java', 'serialization']],
  ['hard', 'Singleton testability', 'Which is the strongest criticism of the classic Singleton for large systems?',
    ["It introduces global mutable state and hidden dependencies, making test isolation and parallel runs hard", "It cannot be implemented in object-oriented languages without special compiler support", "It makes objects too small to be useful for any real application", "It always causes memory leaks because instances can never be freed"], 0, ['singleton', 'testing', 'trade-offs']],
  ['hard', 'Abstract factory extension cost', 'Which change is typically hard in an Abstract Factory design?',
    ["Adding a new kind of product, since every factory interface and implementation must change", "Adding a new product family, because it requires a new concrete factory class and nothing else", 'Swapping the active factory at startup', 'Creating products through the factory from client code'], 0, ['abstract-factory', 'trade-offs']],
  ['hard', 'Decorator ordering', 'What do these two lines print when run?',
    ['108.0 110.0', '108.0 108.0', '110.0 108.0', '110.0 110.0'], 0, ['decorator', 'python', 'ordering'],
    `class Base:
    def cost(self): return 100
class Discount:
    def __init__(self, inner): self.inner = inner
    def cost(self): return self.inner.cost() - 10
class Tax:
    def __init__(self, inner): self.inner = inner
    def cost(self): return self.inner.cost() * 1.2

print(Tax(Discount(Base())).cost(), Discount(Tax(Base())).cost())`],
  ['hard', 'Shallow copy trace', 'What does the program print?',
    ['[\'x\', \'y\'] then [\'x\', \'y\']', '[\'x\'] then [\'x\']', '[\'x\', \'y\'] then [\'x\']', '[\'x\'] then [\'x\', \'z\']'], 0, ['prototype', 'python', 'cloning'],
    `import copy

class Doc:
    def __init__(self, tags):
        self.tags = tags

a = Doc(["x"])
b = copy.copy(a)
b.tags.append("y")
print(a.tags)
c = copy.deepcopy(a)
c.tags.append("z")
print(a.tags)`],
  ['hard', 'Composite recursion trace', 'What does this program print?',
    ['10', '6', '4', '1'], 0, ['composite', 'python', 'recursion'],
    `class Node:
    def __init__(self, size, children=()):
        self.size = size
        self.children = list(children)
    def total(self):
        return self.size + sum(c.total() for c in self.children)

tree = Node(1, [Node(2), Node(3, [Node(4)])])
print(tree.total())`],
  ['hard', 'Proxy controls lifecycle', 'A remote proxy is created by the client, but the real subject is built, cached and sometimes recreated by the proxy itself. Why does this distinguish Proxy from Decorator?',
    ["The proxy manages the subject's lifecycle and access, whereas a decorator receives an already built component", "The decorator always owns the lifecycle of the component and builds it itself", 'The proxy is not allowed to share an interface with the subject', "Decorators cannot be composed in layers, but proxies can be chained freely"], 0, ['proxy', 'decorator', 'comparison']],
  ['hard', 'Bridge class counts', 'You need 3 shape types and 4 rendering back ends. How many classes are needed with a naive subclass-per-combination design versus a Bridge (counting only concrete shapes and concrete renderers)?',
    ['12 versus 7', '7 versus 12', '12 versus 12', '3 versus 4'], 0, ['bridge', 'inheritance']],
  ['hard', 'Dynamic proxy and cross-cutting', 'In Java, a dynamic proxy created with `java.lang.reflect.Proxy` can intercept every call to an interface. Which use is it commonly applied to?',
    ['Cross-cutting concerns such as logging, transactions or security without editing each implementation', "Replacing the JVM garbage collector with a custom implementation at runtime", "Converting classes into interfaces at compile time without changing their callers", "Cloning objects across threads so that each thread gets its own copy"], 0, ['proxy', 'java', 'aop']],
  ['hard', 'Factory method via inheritance', 'In the classic Factory Method pattern, where does the decision about which concrete product to create live?',
    ["In a subclass overriding the creator's factory method", "In a global lookup table owned and filled in by the client code", 'In the product\'s constructor', 'In a static initialiser of the interface'], 0, ['factory-method', 'inheritance']],
  ['hard', 'Singleton versus DI singleton scope', 'A DI container registers a service with a "singleton" lifetime. How does this differ from the classic GoF Singleton pattern?',
    ["The container shares one instance, but the class has a normal constructor and no global static access, so tests can create others", "The container-managed version cannot be shared between classes in the application", 'The classic pattern allows many instances, while the container allows one', "There is no difference at all between the two, apart from the name"], 0, ['singleton', 'dependency-injection', 'comparison']],
  ['hard', 'Adapter object versus class', 'What is the difference between an object adapter and a class adapter?',
    ["An object adapter holds the adaptee by composition; a class adapter inherits from the adaptee (given multiple inheritance)", 'An object adapter inherits the adaptee, while a class adapter holds it by composition', 'An object adapter works only on interfaces, while a class adapter works only on primitives', "There is no difference, because the two names are interchangeable in the catalogue"], 0, ['adapter', 'composition', 'inheritance']],
];
