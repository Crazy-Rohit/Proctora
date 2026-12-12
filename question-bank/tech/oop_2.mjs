// OOP & Design Patterns - part 2: SOLID, DRY/KISS/YAGNI, coupling and cohesion, Law of Demeter, dependency injection
export default [
  // ---------- easy ----------
  ['easy', 'Single responsibility principle', 'What does the Single Responsibility Principle (SRP) state?',
    ['A class should have only one reason to change', 'A class should have only one public method', 'A class should be instantiated only once per program', 'A class should inherit from only one parent'], 0, ['solid', 'srp']],
  ['easy', 'Open closed principle', 'What does the Open/Closed Principle say about software entities?',
    ['They should be open for extension but closed for modification', 'They should be open for modification but closed for extension', 'They should be open to every caller and closed to subclasses', 'They should be closed after the first release and never changed again'], 0, ['solid', 'ocp']],
  ['easy', 'Liskov substitution principle', 'Which statement matches the Liskov Substitution Principle (LSP)?',
    ["A subtype must be usable wherever its base type is expected without breaking correctness", "A subclass may remove methods of its base class when they are not needed by its own clients", 'A base class must know about all of its subclasses', "Subclasses should always expose more public methods than the base class so they add real value"], 0, ['solid', 'lsp']],
  ['easy', 'Interface segregation principle', 'What does the Interface Segregation Principle recommend?',
    ["Prefer several small, focused interfaces over one large general-purpose one", "Place every method of a system in a single shared interface so clients see one contract", 'Make all interfaces extend a common root interface', 'Avoid interfaces and use concrete classes instead'], 0, ['solid', 'isp']],
  ['easy', 'Dependency inversion principle', 'What does the Dependency Inversion Principle (DIP) state?',
    ['High-level modules should depend on abstractions, not on low-level concrete details', "Low-level modules should always call high-level modules directly, bypassing any interfaces", "Dependencies should be created inside the classes that use them, with the new keyword", 'Every class should depend on as many classes as possible'], 0, ['solid', 'dip']],
  ['easy', 'DRY principle', 'What does DRY stand for, and what does it advise?',
    ["Don't Repeat Yourself: each piece of knowledge needs one authoritative representation", "Do Review Yearly: code should be reviewed at fixed intervals, once per release cycle", "Declare Rarely, Yield: variables should seldom be declared, and values yielded early", 'Divide Results Yourself: split every function in two'], 0, ['dry', 'principles']],
  ['easy', 'KISS principle', 'Which idea does the KISS principle express?',
    ['Prefer the simplest design that solves the problem', 'Keep every class in a single file', 'Keep interfaces small by splitting every method into its own interface', 'Keep data structures sorted at all times'], 0, ['kiss', 'principles']],
  ['easy', 'YAGNI principle', 'What does YAGNI ("You Aren\'t Gonna Need It") advise?',
    ['Do not build functionality until it is actually required', 'Remove all comments from production code', 'Never reuse code between projects', "Always add extension points for every feature that might be requested in future"], 0, ['yagni', 'principles']],
  ['easy', 'High cohesion meaning', 'What does high cohesion in a class mean?',
    ['Its members are closely related and work together toward one purpose', "It depends on many other classes in the system to get its work done", "It contains as many methods as possible so that callers rarely need other classes", 'It exposes all of its fields publicly'], 0, ['cohesion', 'design']],
  ['easy', 'Low coupling meaning', 'What is the desirable goal regarding coupling between modules?',
    ["Keep coupling low so changes in one module rarely force changes in others", "Keep coupling high so modules can share internal details and avoid extra indirection", 'Eliminate all communication between modules', "Make every module depend on a central god class that coordinates all work"], 0, ['coupling', 'design']],
  ['easy', 'Law of Demeter idea', 'What is the core idea of the Law of Demeter ("principle of least knowledge")?',
    ["A method should talk only to its immediate collaborators, not to the internals of their objects", "A method should navigate through as many distant objects as possible to gather all the data it needs", "Classes should expose all their internals so that other classes can freely inspect them", 'Every class must implement a Demeter interface'], 0, ['law-of-demeter', 'coupling']],
  ['easy', 'Dependency injection defined', 'What is dependency injection?',
    ["Supplying an object's collaborators from outside instead of letting it create them", "Copying the source code of a library directly into your own project so that it can be edited", "Replacing inheritance hierarchies with global variables that every class reads and writes", "Loading all classes of the application into memory at startup instead of on demand"], 0, ['dependency-injection', 'ioc']],
  ['easy', 'Constructor injection', 'What is constructor injection?',
    ['Dependencies are passed in as constructor arguments when the object is created', "Dependencies are fetched from a global registry inside methods whenever they are needed", 'Dependencies are set through public fields after creation by reflection only', 'Dependencies are inherited from the parent constructor'], 0, ['dependency-injection', 'constructors']],
  ['easy', 'Inversion of control', 'What does inversion of control (IoC) mean in practice?',
    ["A framework or container decides when to call your code and create your objects, not your own code", "Control flow statements are executed in reverse order, so the last statement written runs first", "Child classes control the creation of their parent classes at runtime in a reversed hierarchy", 'Loops are replaced by recursion'], 0, ['ioc', 'dependency-injection']],
  ['easy', 'Copy paste violates', 'The same 15-line discount calculation has been pasted into four classes. Which principle is mainly violated?',
    ['DRY', 'Interface segregation', 'Liskov substitution', 'Dependency inversion'], 0, ['dry', 'code-smells']],
  ['easy', 'Fat interface', 'An interface has 25 methods and most implementers leave many of them empty or throwing exceptions. Which principle is violated?',
    ['Interface Segregation Principle', 'Open/Closed Principle', 'Law of Demeter', 'YAGNI'], 0, ['solid', 'isp']],
  ['easy', 'Speculative generality', 'A team adds plugin hooks, configuration files and three abstract layers for a feature nobody has requested. Which principle does this violate?',
    ['YAGNI', 'Liskov substitution', 'Dependency inversion', 'Single responsibility'], 0, ['yagni', 'overengineering']],

  // ---------- medium ----------
  ['medium', 'SRP violation spotted', 'Which principle does this class violate, and what is the natural fix?',
    ["SRP: split data, persistence and rendering into separate classes", "LSP: make `Invoice` extend `Printer` so the printing logic is inherited", "ISP: add more methods to `Invoice` so that clients can reach everything", 'OCP: make every method static'], 0, ['solid', 'srp', 'refactoring'],
    `class Invoice {
  double total() { /* pricing rules */ }
  void saveToDatabase() { /* SQL */ }
  String toPdf() { /* layout and fonts */ }
  void emailToCustomer() { /* SMTP */ }
}`],
  ['medium', 'OCP violation spotted', 'Every new shape forces an edit to `areaOf`. Which principle is violated, and which refactoring addresses it?',
    ["Open/Closed: give each shape its own `area()` method, called polymorphically", 'Liskov: make `Shape` a final class', "Interface segregation: split `areaOf` into smaller `if` blocks per shape type", 'Law of Demeter: pass the shape through a mediator'], 0, ['solid', 'ocp', 'polymorphism'],
    `double areaOf(Shape s) {
  if (s.type == "circle")    return PI * s.r * s.r;
  if (s.type == "rectangle") return s.w * s.h;
  // add another if for every new shape
  throw new IllegalArgumentException();
}`],
  ['medium', 'Square rectangle LSP', 'A `Square` class extends `Rectangle` and overrides both setters so that width and height stay equal. Why does this violate the Liskov Substitution Principle?',
    ["Code written for `Rectangle` that sets width and height separately breaks when given a `Square`", "Squares cannot have a width property, because a square has only a single side length", "The override makes the setters private, so any caller of `Rectangle` fails to compile", "A square is not a kind of shape in geometry, so it can never extend any class"], 0, ['solid', 'lsp', 'inheritance'],
    `void stretch(Rectangle r) {
  r.setWidth(5);
  r.setHeight(2);
  assert r.area() == 10;   // fails for Square
}`],
  ['medium', 'Throwing unsupported', 'A subclass overrides `fly()` from `Bird` and throws `UnsupportedOperationException` for penguins. Which principle does this most directly violate?',
    ['Liskov Substitution Principle', 'DRY', 'KISS', 'Law of Demeter'], 0, ['solid', 'lsp']],
  ['medium', 'ISP violation robot', 'Which principle is violated here, and what is the best fix?',
    ["ISP: split `Worker` into smaller interfaces like `Workable` and `Feedable`", "SRP: delete the `Robot` class and keep only human workers in the system", "DIP: make `Worker` a concrete class so that the code depends on it directly", "OCP: add a switch on the worker type inside every method of `Robot`"], 0, ['solid', 'isp', 'refactoring'],
    `interface Worker {
  void work();
  void eat();
  void sleep();
}
class Robot implements Worker {
  public void work() { /* ok */ }
  public void eat()   { /* does nothing */ }
  public void sleep() { /* does nothing */ }
}`],
  ['medium', 'DIP violation repository', 'Which principle does this code violate, and how can it be fixed?',
    ["DIP: depend on an `OrderRepository` abstraction supplied from outside, not on `MySqlOrderRepository`", "LSP: make `OrderService` extend `MySqlOrderRepository` so it inherits the save method", "ISP: remove the `save` method from the service and keep only the query methods", "SRP: move the constructor of the service into a static initialiser block"], 0, ['solid', 'dip', 'dependency-injection'],
    `class OrderService {
  private MySqlOrderRepository repo = new MySqlOrderRepository();
  void place(Order o) { repo.save(o); }
}`],
  ['medium', 'Testability through injection', 'Why does constructor injection of a collaborator usually make a class easier to unit test?',
    ["A test can pass in a fake collaborator without touching the real database or network", "The test framework ignores classes that use constructors, so fewer tests are needed", "Injected collaborators are always faster than the real ones they replace in production", 'It removes the need to write assertions'], 0, ['dependency-injection', 'testing']],
  ['medium', 'Demeter violation train wreck', 'Which design problem does this line show, and what is the usual remedy?',
    ["Law of Demeter violation: add a delegating method such as `order.customerCity()` for callers", "Liskov violation: change `Order` to extend `Customer` so the city is inherited", "DRY violation: store the city in a global variable that every caller reads", "Interface segregation: make `getCity` private so that callers cannot use it"], 0, ['law-of-demeter', 'coupling', 'refactoring'],
    'String city = order.getCustomer().getAddress().getCity();'],
  ['medium', 'Demeter allowed calls', 'According to the Law of Demeter, inside method `m` of class `C`, which of these calls is allowed?',
    ["Calling methods on `m`'s parameters, on objects `m` creates, and on `C`'s fields", "Calling methods on the objects returned by a parameter's getter chain, as deep as needed", 'Calling any method of any class reachable from a global', 'Calling private methods of parameter objects directly'], 0, ['law-of-demeter', 'coupling']],
  ['medium', 'Coincidental duplication', 'Two modules have similar-looking code today, but they model different business rules that change for different reasons. What is the sound approach?',
    ['Leave them separate; merging unrelated knowledge couples two reasons to change', "Merge them at once because duplication is always worse than coupling in any design", 'Copy the code into a third module to make three versions', 'Delete one module and reuse the other regardless of behaviour'], 0, ['dry', 'coupling', 'trade-offs']],
  ['medium', 'Low cohesion utility', 'A class named `Utils` contains date formatting, password hashing, JSON parsing and file copying. What is the main design weakness?',
    ["Low cohesion: unrelated responsibilities grouped by convenience, not purpose", "High coupling to the operating system only, since the methods wrap file and date APIs", 'It breaks the Liskov substitution principle', 'It is too small to be useful'], 0, ['cohesion', 'code-smells']],
  ['medium', 'Worst coupling kind', 'Which type of coupling is generally considered the strongest and most harmful?',
    ['Content coupling, where one module reads or changes another module\'s internal data', 'Data coupling, where modules pass only needed parameters', "Message coupling, where modules communicate only through a well-defined public interface", 'Stamp coupling, where a record is passed and only part of it is used'], 0, ['coupling', 'design']],
  ['medium', 'Constructor versus setter injection', 'Which is a real advantage of constructor injection over setter injection for a mandatory dependency?',
    ["The object can never exist half-configured, and the dependency can be kept immutable", "Constructor injection allows circular dependencies without any problem or special handling", 'Setters cannot be called by a container', 'Constructor injection removes the need for interfaces'], 0, ['dependency-injection', 'immutability']],
  ['medium', 'Service locator drawback', 'What is a common drawback of the Service Locator pattern compared with constructor injection?',
    ["Dependencies are hidden in the class body instead of being visible in its constructor signature", "It cannot return more than one type of object, so every service needs its own dedicated locator class", 'It requires every class to be abstract', 'It makes dependencies faster to replace in tests'], 0, ['dependency-injection', 'service-locator']],
  ['medium', 'Inject the clock', 'A method uses `Instant.now()` directly to decide whether a coupon has expired, which makes tests flaky. What refactoring improves testability?',
    ['Inject a `Clock` abstraction and read the time through it', 'Make the method static', 'Wrap the call in a `try`/`catch` block', "Store the current time in a global constant at application startup"], 0, ['dependency-injection', 'testing']],
  ['medium', 'Composition root', 'What is the "composition root" in an application that uses dependency injection?',
    ['The single place near the entry point where the object graph is wired together', "The root class that every other class in the application must extend or implement", 'A table of all interfaces in the system', 'A base class that provides common helper methods'], 0, ['dependency-injection', 'architecture']],
  ['medium', 'KISS violation', 'To load one configuration string, a developer builds an abstract factory, a registry and three strategy classes. Which principle is most clearly broken?',
    ['KISS', 'Liskov substitution', 'Interface segregation', 'Law of Demeter'], 0, ['kiss', 'overengineering']],
  ['medium', 'Rule of three', 'What does the "rule of three" suggest about removing duplication?',
    ['Wait until a pattern appears about three times before extracting an abstraction', "Every function should have at most three parameters, otherwise it needs refactoring", 'Each class should have exactly three methods', 'Code should be reviewed three times before release'], 0, ['dry', 'refactoring']],
  ['medium', 'DI container role', 'Which responsibility belongs to a dependency injection container?',
    ["Building objects and supplying their declared dependencies, often managing lifetimes", 'Compiling source code into bytecode', "Enforcing the Liskov substitution principle at runtime across all registered services", 'Generating database schemas from classes'], 0, ['dependency-injection', 'ioc']],

  // ---------- hard ----------
  ['hard', 'LSP preconditions', 'Under design-by-contract, which change in a subclass method most clearly violates LSP?',
    ['Requiring stricter input than the base method (strengthening preconditions)', "Accepting a wider range of inputs than the base method (weakening preconditions)", 'Guaranteeing a stronger result than the base method', 'Returning a more specific subtype than the base method'], 0, ['solid', 'lsp', 'contracts']],
  ['hard', 'LSP postconditions', 'A base method `sort(list)` promises a stable ordering. A subclass override returns a correct but unstable ordering. Why is this a design problem?',
    ['It weakens a postcondition that callers of the base type may rely on', "It strengthens a precondition that callers of the base type must now satisfy", 'It adds a new public method to the subclass', 'It changes the method name'], 0, ['solid', 'lsp', 'contracts']],
  ['hard', 'DI versus DIP', 'How do dependency injection (DI) and the dependency inversion principle (DIP) relate?',
    ["DIP is a principle about depending on abstractions; DI is a technique for supplying implementations from outside", "They are the same thing described in two different ways by different authors", "DI forbids the use of interfaces, which DIP requires in every design", 'DIP is only about containers, while DI is only about inheritance'], 0, ['solid', 'dip', 'dependency-injection']],
  ['hard', 'Who owns the abstraction', 'In a proper application of DIP, where should the `NotificationSender` interface used by a high-level `OrderService` conceptually belong?',
    ['With the high-level module, so the low-level email module implements an interface that the policy layer defines', 'With the low-level email module, so the high-level module imports it from there', 'In a shared global utilities package used by everything', 'It should not exist because concrete classes are preferred'], 0, ['solid', 'dip', 'architecture']],
  ['hard', 'ISP versus SRP', 'How is the Interface Segregation Principle different from the Single Responsibility Principle?',
    ["ISP is about what a client is forced to depend on; SRP is about why a class changes", "ISP applies only to database access code, while SRP applies only to user interface code", 'They are identical rules about method counts', 'ISP forbids classes, while SRP forbids interfaces'], 0, ['solid', 'isp', 'srp']],
  ['hard', 'Singleton hidden dependency', 'Why does calling `Config.getInstance()` from deep inside many classes hurt design compared with injecting a config object?',
    ['It creates hidden global dependencies that are hard to see, replace in tests and reason about', "It makes the config object immutable, so no class can ever change a setting", "It forces all classes that call it to be declared abstract or final", "It prevents the config from being read at all from classes outside its package"], 0, ['dependency-injection', 'singleton', 'coupling']],
  ['hard', 'Cyclic dependency fix', 'Module A calls module B, and B needs to call back into A, creating a dependency cycle. Which technique best breaks the cycle?',
    ['Introduce an interface owned by B that A implements, so B depends on the abstraction rather than on A', "Merge A and B into one class regardless of how large the result becomes", "Copy B's code into A so that the call to B disappears entirely", "Make both modules read each other's private fields instead of calling methods"], 0, ['dip', 'coupling', 'architecture']],
  ['hard', 'Captive dependency', 'In a DI container, a long-lived singleton service receives a request-scoped (short-lived) service through its constructor. What is the problem?',
    ["The short-lived service is captured and lives as long as the singleton, so it may carry stale state across requests", "The container will refuse to build any object graph that contains a singleton", "The singleton is created again for every request that the container handles", "The injected service becomes immutable automatically once the singleton holds it"], 0, ['dependency-injection', 'lifetimes', 'pitfalls']],
  ['hard', 'Temporal coupling', 'A class requires callers to invoke `init()` and then `connect()` before `send()`, otherwise `send()` fails. Which problem is this?',
    ['Temporal coupling, because correct behaviour depends on call order not enforced by the type system', "Content coupling through shared memory between the two methods of the class", "A violation of the Law of Demeter, because of long call chains", "Excessive cohesion between the three methods"], 0, ['coupling', 'design', 'constructors']],
  ['hard', 'Lack of cohesion metric', 'In the LCOM (lack of cohesion of methods) family of metrics, what does a high value usually indicate?',
    ['Methods use largely disjoint sets of fields, suggesting the class should be split', "Methods all use the same fields, suggesting the class has excellent cohesion and design", 'The class has too few lines of code', 'The class is tightly coupled to the database'], 0, ['cohesion', 'metrics']],
  ['hard', 'Fluent API and Demeter', 'A fluent builder chain such as `query.select("a").from("t").where("x")` looks like a long call chain. Why is it usually not a Law of Demeter violation?',
    ["Each call returns the same builder or a similar abstraction, not a navigation through unrelated objects' internals", "Fluent APIs are exempt from every design principle because they are convenient", "Method chaining only exists in functional languages, so the rule is irrelevant", 'The calls happen in a single statement so the rule does not apply'], 0, ['law-of-demeter', 'builder', 'trade-offs']],
  ['hard', 'Array covariance and LSP', 'In Java, `Dog[]` is a subtype of `Animal[]`, so `Animal[] a = new Dog[1]; a[0] = new Cat();` compiles but fails at runtime. Which principle does this behaviour illustrate being broken?',
    ['Liskov substitution: a `Dog[]` cannot safely be used everywhere an `Animal[]` is expected', "Interface segregation: arrays expose far too many methods for most clients", "Single responsibility: arrays do two jobs, storing values and indexing them", "YAGNI: arrays are unnecessary features that most programs never use"], 0, ['lsp', 'covariance', 'java']],
  ['hard', 'OCP limits', 'Which statement about the Open/Closed Principle is most accurate in practice?',
    ["You cannot be closed against every change, so you protect against the kinds of change that actually occur", 'Following OCP means classes may never be edited, even to fix bugs', "OCP is achieved by making all classes final so that nobody can change them", "OCP forbids the use of interfaces and polymorphism in any well-designed system"], 0, ['solid', 'ocp', 'trade-offs']],
];
