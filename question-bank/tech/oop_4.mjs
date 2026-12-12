// OOP & Design Patterns - part 4: behavioural patterns, UML relations, code smells and refactoring, architecture, DDD, immutability
export default [
  // ---------- easy ----------
  ['easy', 'Strategy intent', 'What is the intent of the Strategy pattern?',
    ["Define a family of interchangeable algorithms and let the client pick one at runtime", "Ensure only one instance of an algorithm class exists and share it across the whole program", 'Convert an algorithm\'s interface to another interface', 'Build an algorithm step by step with a fluent API'], 0, ['strategy', 'behavioural']],
  ['easy', 'Observer intent', 'What does the Observer pattern define?',
    ["A one-to-many dependency so that dependents are notified automatically when one object changes state", "A single object that controls the creation of all other objects and tracks every instance they make", 'A tree of objects treated uniformly', 'A way to traverse a collection without exposing its structure'], 0, ['observer', 'behavioural']],
  ['easy', 'Command intent', 'What is the Command pattern?',
    ["It encapsulates a request as an object, enabling queuing, logging and undo", "It converts the interface of one class into the interface that clients expect", 'It shares state across many small objects', 'It provides a simple facade to a subsystem'], 0, ['command', 'behavioural']],
  ['easy', 'State intent', 'What does the State pattern let an object do?',
    ["Change its behaviour when its internal state changes, as if it changed class", "Store its history of changes so that earlier states can be restored later", 'Notify other objects when it changes', "Avoid being copied by other objects, by hiding its constructor and clone method"], 0, ['state', 'behavioural']],
  ['easy', 'Template method intent', 'What is the Template Method pattern?',
    ["A base class defines an algorithm's skeleton and lets subclasses override specific steps", "A class that generates other classes from a template file at build time and compiles them", 'A pattern that wraps objects to add features', 'A technique for cloning an object from a template instance'], 0, ['template-method', 'behavioural']],
  ['easy', 'Iterator intent', 'What does the Iterator pattern provide?',
    ["Sequential access to a collection's elements without exposing its underlying representation", "A way to sort any collection in place by using a comparison supplied by the caller and its own state", 'A single global access point to a collection', 'A tree of nested collections'], 0, ['iterator', 'behavioural']],
  ['easy', 'Chain of responsibility intent', 'What is the idea behind Chain of Responsibility?',
    ['Pass a request along a chain of handlers until one of them handles it', 'Send a request to every handler at the same time and merge the results', 'Store requests and replay them later', 'Let a mediator route every request between two objects'], 0, ['chain-of-responsibility', 'behavioural']],
  ['easy', 'Mediator intent', 'What does the Mediator pattern do?',
    ["Centralises communication so objects do not refer to each other directly", "Makes two incompatible interfaces compatible by wrapping one of them", 'Creates objects through a shared factory', "Defines a one-to-many notification mechanism between a subject and its observers"], 0, ['mediator', 'behavioural']],
  ['easy', 'UML association', 'In UML, a plain solid line between two classes (for example Teacher and Student) represents which relationship?',
    ['Association', 'Inheritance', 'Realisation', 'Dependency'], 0, ['uml', 'association']],
  ['easy', 'UML aggregation', 'In UML, an empty (hollow) diamond at one end of a line indicates which relationship?',
    ["Aggregation: a whole whose parts can exist independently", "Composition: parts that are destroyed along with the whole", 'Inheritance: a subclass of a base class', 'Realisation: a class implementing an interface'], 0, ['uml', 'aggregation']],
  ['easy', 'UML composition', 'In UML, a filled (solid) diamond at one end of a line indicates which relationship?',
    ['Composition: the parts\' lifetime is bound to the whole', 'Aggregation: the parts outlive the whole', "Dependency: the whole temporarily uses the part, for example as a parameter", 'Generalisation: the whole inherits from the part'], 0, ['uml', 'composition']],
  ['easy', 'UML inheritance arrow', 'Which UML notation represents inheritance (generalisation)?',
    ["A solid line with a hollow triangle at the parent class", "A dashed line with an open arrowhead pointing at the used class", 'A solid line with a filled diamond', 'A dotted line with a filled circle'], 0, ['uml', 'inheritance']],
  ['easy', 'Long method smell', 'A 300-line method does validation, calculation, persistence and formatting. Which refactoring is the most direct first step?',
    ['Extract Method', 'Inline Class', 'Introduce Singleton', 'Hide Delegate'], 0, ['refactoring', 'long-method']],
  ['easy', 'Refactoring defined', 'What does refactoring mean?',
    ["Restructuring code to improve its design without changing external behaviour", "Rewriting an application in a different language to improve its performance", 'Adding features to meet a new requirement', 'Fixing a defect by adding a special case'], 0, ['refactoring', 'basics']],
  ['easy', 'God class smell', 'A single class with hundreds of methods and fields that knows about nearly every part of the system is commonly called which smell?',
    ['God class (large class)', 'Lazy class', 'Data class', 'Speculative interface'], 0, ['code-smells', 'god-class']],
  ['easy', 'Layered architecture', 'In a typical layered architecture (presentation, business, data access), which direction should dependencies normally point?',
    ["From upper layers down to lower ones, with lower layers unaware of upper ones", "From the data layer up to the presentation layer, so that the UI stays independent", 'In both directions between all layers', 'From every layer into the presentation layer'], 0, ['architecture', 'layering']],
  ['easy', 'Entity versus value object', 'In domain-driven design, what mainly distinguishes an entity from a value object?',
    ["An entity has a persistent identity; a value object is defined only by its attributes", 'An entity has no behaviour, while a value object has behaviour', "An entity is always immutable, while a value object is always mutable and replaceable", "An entity is stored in memory only, while a value object is stored in a database"], 0, ['ddd', 'entity', 'value-object']],
  ['easy', 'Immutable object benefit', 'What is a key benefit of immutable objects?',
    ["They can be shared between threads and callers without locking or accidental changes", "They use less memory than any mutable object because they are never copied", "They can be modified faster than mutable objects since no checks are needed", "They allow subclasses to change their fields directly, bypassing the original constructor"], 0, ['immutability', 'basics']],

  // ---------- medium ----------
  ['medium', 'Strategy code', 'Which pattern is shown, and what advantage does it give?',
    ['Strategy: the shipping algorithm can be swapped without editing `Order`', "Adapter: it converts `Order` to a different interface that clients expect", 'Prototype: it clones the shipping cost', 'Singleton: only one `Order` is allowed'], 0, ['strategy', 'behavioural'],
    `interface ShippingCost { double of(Order o); }
class Flat    implements ShippingCost { public double of(Order o) { return 5.0; } }
class ByWeight implements ShippingCost { public double of(Order o) { return o.kg * 1.2; } }

class Order {
  double kg;
  ShippingCost strategy;
  double shipping() { return strategy.of(this); }
}`],
  ['medium', 'Observer code', 'Which pattern is implemented here?',
    ['Observer', 'Mediator', 'Command', 'Proxy'], 0, ['observer', 'behavioural'],
    `class Stock {
  private final List<PriceListener> listeners = new ArrayList<>();
  private double price;
  void subscribe(PriceListener l) { listeners.add(l); }
  void setPrice(double p) {
    this.price = p;
    for (PriceListener l : listeners) l.onChange(p);
  }
}`],
  ['medium', 'Command undo trace', 'What does this program print?',
    ['az [\'\', \'a\']', 'abz [\'\']', 'z []', 'az [\'a\']'], 0, ['command', 'undo', 'python'],
    `class Editor:
    def __init__(self):
        self.text = ""
        self.history = []
    def do(self, add):
        self.history.append(self.text)
        self.text += add
    def undo(self):
        self.text = self.history.pop()

e = Editor()
e.do("a"); e.do("b"); e.do("c")
e.undo(); e.undo()
e.do("z")
print(e.text, e.history)`],
  ['medium', 'State pattern code', 'Which design problem does moving the branching into state classes solve?',
    ["It replaces large conditionals on a state field with polymorphic state objects, so adding a state leaves `Door` unchanged", "It makes the door thread-safe because only one state can run at a time", "It removes the need for any methods in `Door`, which becomes an empty class", "It lets the door object be cloned cheaply without copying its fields"], 0, ['state', 'polymorphism'],
    `// before
class Door {
  String state = "closed";
  void push() {
    if (state.equals("closed")) state = "open";
    else if (state.equals("locked")) System.out.println("locked");
    else if (state.equals("open"))   state = "open";
  }
}
// after: Door delegates push() to a State object (ClosedState, LockedState, OpenState)`],
  ['medium', 'Template method code', 'Which pattern is `DataExporter`, and which method is the template method?',
    ["Template Method: `export` fixes the step order, subclasses supply `format`", "Strategy; `format` is injected through the constructor as a separate object", 'Factory Method; `open` creates products', 'Builder; `export` builds the exporter'], 0, ['template-method', 'behavioural'],
    `abstract class DataExporter {
  public final void export() {
    open();
    String data = format();     // varies by subclass
    write(data);
    close();
  }
  protected abstract String format();
  private void open()  { /* shared */ }
  private void write(String s) { /* shared */ }
  private void close() { /* shared */ }
}`],
  ['medium', 'Chain of responsibility trace', 'What does this program print?',
    ['manager clerk unhandled', 'clerk clerk director', 'manager manager unhandled', 'director clerk unhandled'], 0, ['chain-of-responsibility', 'python'],
    `class Handler:
    def __init__(self, name, limit, nxt=None):
        self.name, self.limit, self.nxt = name, limit, nxt
    def handle(self, n):
        if n <= self.limit:
            return self.name
        return self.nxt.handle(n) if self.nxt else "unhandled"

chain = Handler("clerk", 10, Handler("manager", 100, Handler("director", 1000)))
print(chain.handle(50), chain.handle(5), chain.handle(5000))`],
  ['medium', 'Observer unsubscribe trace', 'What does this program print?',
    ['[(\'A\', 1), (\'B\', 1), (\'B\', 2)]', '[(\'A\', 1), (\'B\', 1), (\'A\', 2), (\'B\', 2)]', '[(\'B\', 1), (\'B\', 2)]', '[(\'A\', 1), (\'A\', 2)]'], 0, ['observer', 'python'],
    `class Subject:
    def __init__(self): self.obs = []
    def attach(self, o): self.obs.append(o)
    def detach(self, o): self.obs.remove(o)
    def notify(self, v):
        for o in list(self.obs): o(v)

log = []
s = Subject()
a = lambda v: log.append(("A", v))
b = lambda v: log.append(("B", v))
s.attach(a); s.attach(b)
s.notify(1)
s.detach(a)
s.notify(2)
print(log)`],
  ['medium', 'Exhausted iterator', 'What does this Python code print?',
    ['[1, 2, 3] []', '[1, 2, 3] [1, 2, 3]', '[] [1, 2, 3]', '[1, 2, 3] [3]'], 0, ['iterator', 'python'],
    `it = iter([1, 2, 3])
print(list(it), list(it))`],
  ['medium', 'Mediator code', 'In this chat-room design, what does the Mediator pattern achieve?',
    ['Users talk only to the `ChatRoom`, so they are not coupled to each other', "Each user holds a reference to every other user and sends messages directly", 'The chat room creates users through a factory', 'Messages are copied into a prototype object'], 0, ['mediator', 'coupling'],
    `class ChatRoom {
  private final List<User> users = new ArrayList<>();
  void join(User u) { users.add(u); u.setRoom(this); }
  void send(User from, String msg) {
    for (User u : users) if (u != from) u.receive(msg);
  }
}
class User {
  private ChatRoom room;
  void say(String m) { room.send(this, m); }
}`],
  ['medium', 'Strategy versus state', 'How do Strategy and State differ in intent, even though their class diagrams look alike?',
    ["Strategy is chosen by the client to vary an algorithm; State changes itself as the object moves between states", "State is chosen by the client to vary an algorithm, while Strategy changes on its own", "Strategy is a creational pattern, while State is a structural pattern for classes", "They differ only in the names of the classes and methods used in the diagram"], 0, ['strategy', 'state', 'comparison']],
  ['medium', 'UML dependency', 'In UML, a dashed arrow from class `ReportPrinter` to class `Logger` means what?',
    ['`ReportPrinter` depends on `Logger`, for example by using it as a parameter or local variable', "`ReportPrinter` inherits from `Logger` and reuses its fields and methods", "`ReportPrinter` owns `Logger` as a permanent part and destroys it with itself", "`ReportPrinter` implements the `Logger` interface and provides its operations"], 0, ['uml', 'dependency']],
  ['medium', 'UML realisation', 'In UML, which notation shows that a class implements an interface?',
    ['A dashed line with a hollow triangle pointing at the interface', 'A solid line with a filled diamond at the interface', "A solid line with an open arrow pointing from the interface to the class", 'A dotted line with a circle at the class'], 0, ['uml', 'realization']],
  ['medium', 'Composition versus aggregation', 'A `House` has `Room` objects that are created by the house and have no meaning once it is demolished, while a `Team` has `Player` objects who can join other teams. Which UML relationships fit?',
    ['House to Room is composition; Team to Player is aggregation', 'House to Room is aggregation; Team to Player is composition', 'Both are composition', 'Both are inheritance'], 0, ['uml', 'composition', 'aggregation']],
  ['medium', 'Feature envy', 'A method in `Invoice` spends most of its time calling getters on `Customer` to compute values. Which smell is this and what is the usual fix?',
    ['Feature envy: move the method (or part of it) to `Customer`', "Shotgun surgery: merge all of the classes involved into one big class", 'Lazy class: delete `Customer`', 'Speculative generality: add an interface'], 0, ['code-smells', 'feature-envy', 'refactoring']],
  ['medium', 'Shotgun surgery', 'Changing one business rule forces small edits in a dozen unrelated classes. Which smell is this?',
    ['Shotgun surgery', 'Divergent change', 'Data class', 'Dead code'], 0, ['code-smells', 'shotgun-surgery']],
  ['medium', 'Primitive obsession', 'An application passes phone numbers, currency amounts and ZIP codes around as plain strings and doubles, repeating the same validation in many places. Which refactoring helps most?',
    ["Replace primitives with small value objects like `PhoneNumber` and `Money`", "Replace all methods with static methods so the validation code can be shared everywhere", 'Make every string field public', 'Convert the classes to singletons'], 0, ['code-smells', 'primitive-obsession', 'value-object']],
  ['medium', 'Replace conditional with polymorphism', 'A method contains a `switch` on an employee type in several places to compute pay, bonus and holidays. Which refactoring fits?',
    ['Replace Conditional with Polymorphism: one subclass or strategy per type', 'Inline Method on every case', 'Introduce a Singleton for the switch', "Add a global flag for the type, checked by every method before it computes pay"], 0, ['refactoring', 'polymorphism', 'code-smells']],
  ['medium', 'Dependency rule clean architecture', 'What is the central rule of Clean Architecture regarding source-code dependencies?',
    ["Source dependencies point inward, so inner policy layers know nothing of outer frameworks and databases", "Source dependencies point outward from policy to frameworks, so business rules may call the framework and database code directly", 'Every layer must depend on the database layer', 'Dependencies are unrestricted as long as tests pass'], 0, ['clean-architecture', 'dependency-rule']],
  ['medium', 'Ports and adapters', 'In hexagonal (ports and adapters) architecture, what is an adapter?',
    ["An implementation that connects an external technology such as HTTP or a database to a port of the application core", "A class that stores business rules inside the UI layer of the application", "A global static helper class for date handling that every layer shares", "A subclass of the domain entity that adds persistence behaviour to it"], 0, ['hexagonal', 'architecture', 'adapter']],
  ['medium', 'Aggregate root', 'In DDD, what is the role of an aggregate root?',
    ['It is the single entry point through which outside code changes the aggregate and its invariants are protected', "It is the database table that stores all of the entities of the aggregate", "It is the top class in the inheritance tree of the whole domain model", "It is a UI component that displays the aggregate to the end user"], 0, ['ddd', 'aggregate']],
  ['medium', 'Repository pattern', 'What is the main purpose of a repository in domain-driven design?',
    ['To provide a collection-like interface for retrieving and storing aggregates while hiding persistence details', "To validate user input in the presentation layer before it reaches the domain", "To send messages between microservices through a shared broker", "To define the colours and layout of the user interface for the domain"], 0, ['ddd', 'repository']],
  ['medium', 'Value object equality', 'What does this program print?',
    ['True False', 'True True', 'False False', 'False True'], 0, ['value-object', 'immutability', 'python'],
    `from dataclasses import dataclass

@dataclass(frozen=True)
class Money:
    amount: int
    cur: str

a = Money(5, "USD")
b = Money(5, "USD")
print(a == b, a is b)`],

  // ---------- hard ----------
  ['hard', 'Lapsed listener', 'A long-lived subject keeps strong references to observers. A short-lived view subscribes but never unsubscribes. What problem results?',
    ['A memory leak, because the subject keeps the view reachable and it can never be garbage collected', "The view receives no notifications at all after it has subscribed once", "The subject is destroyed too early, before it can notify any observer", "The observers are always notified in a random order on each change"], 0, ['observer', 'memory-leak', 'pitfalls']],
  ['hard', 'Push versus pull observer', 'In the Observer pattern, what is a drawback of the push model, where the subject sends all changed data in the notification?',
    ["The subject must guess what each observer needs, coupling it to their data needs", "Observers must poll the subject repeatedly to find out whether its state has changed", 'Only one observer can be registered at a time', 'The notification can only be sent once'], 0, ['observer', 'trade-offs']],
  ['hard', 'Command and undo design', 'Which design is required for a command to support reliable undo?',
    ["The command must store enough state, such as previous values, to reverse its effect", 'The command must be a Singleton', 'The command must execute in a separate thread', "The command must not hold any references to the receiver, so that it stays reusable"], 0, ['command', 'undo', 'design']],
  ['hard', 'Template method versus strategy', 'What is a key trade-off between Template Method and Strategy for varying an algorithm?',
    ["Template Method varies behaviour by inheritance at compile time; Strategy varies it by composition, even at runtime", 'Template Method can change at runtime, while Strategy cannot', 'Strategy requires inheritance, while Template Method requires interfaces only', 'They are equivalent in flexibility and coupling'], 0, ['template-method', 'strategy', 'comparison']],
  ['hard', 'Concurrent modification', 'In Java, an enhanced `for` loop over an `ArrayList` calls `list.remove(x)` inside the loop body. What typically happens on the next iteration?',
    ['A ConcurrentModificationException, because the fail-fast iterator detects a structural change it did not make', 'The element is removed silently and the loop continues correctly', "The list is sorted automatically before the loop moves on to the next element", "The loop restarts from the first element of the list with the updated contents"], 0, ['iterator', 'java', 'pitfalls']],
  ['hard', 'Chain order matters', 'In a Chain of Responsibility used for HTTP middleware, why does the order of handlers matter?',
    ["Each handler may stop the chain or alter the request, so authentication after the business handler would run too late", "The order only affects compile time, not how the requests are handled", "Handlers always run in parallel, so order is irrelevant to the outcome", 'Only the first handler ever runs, so the order is cosmetic'], 0, ['chain-of-responsibility', 'middleware']],
  ['hard', 'Mediator becomes god object', 'What is the most common risk of the Mediator pattern as a system grows?',
    ["The mediator accumulates all interaction logic and becomes a large god object", 'The colleagues can no longer be created', "The colleagues must all inherit from the mediator class to be registered with it", 'The pattern forbids adding new colleagues'], 0, ['mediator', 'trade-offs']],
  ['hard', 'Separate iterator object', 'Why is the Iterator pattern usually designed so that an iterator is a separate object from the collection?',
    ["Several independent traversals can be in progress at once, each with its own position", "The collection cannot store data and iterate at the same time without extra locking or copying", 'Iterators are required to be immutable', 'It makes collections faster to sort'], 0, ['iterator', 'design']],
  ['hard', 'Anemic domain model', 'Which description fits an anemic domain model, and why is it often criticised?',
    ["Entities hold only data and accessors while all behaviour lives in service classes, scattering invariants away from the data", "Entities contain all of the business logic and hold no data of their own", 'Entities are mapped to database tables one-to-one by definition', "Entities are immutable value objects without any identity or lifecycle"], 0, ['ddd', 'anemic-model', 'code-smells']],
  ['hard', 'Bounded context', 'What does a bounded context mean in DDD?',
    ["A boundary within which a domain model and its ubiquitous language are consistent, so one word may mean different things elsewhere", "A database schema that every service in the company must share and never change", "A class that contains every entity of the domain in one place", "A time limit for processing a request before it is rejected"], 0, ['ddd', 'bounded-context']],
  ['hard', 'Final reference not immutable', 'A class declares `private final List<String> tags` and returns it directly from `getTags()`. Why is the class still not immutable?',
    ["`final` fixes only the reference, so callers can still modify the list contents unless it is copied or wrapped read-only", "`final` fields can be reassigned by subclasses that override the getter", '`final` lists are converted back to mutable ones by the JVM', "Immutable classes must not have getters, since getters expose their state"], 0, ['immutability', 'defensive-copy', 'java']],
  ['hard', 'Defensive copy on input', 'An immutable `Booking` class stores the `Date` passed to its constructor directly in a field. What can go wrong and what fixes it?',
    ["The caller keeps a reference and can mutate the date later, so store a copy", "The date becomes null after construction, so a setter should be used instead", 'The date cannot be compared, so use a string', 'Nothing, because dates are immutable in every language'], 0, ['immutability', 'defensive-copy']],
  ['hard', 'Value object invariants', 'Why should a value object such as `EmailAddress` validate its format in its constructor?',
    ["So every instance is guaranteed valid and callers never need to re-check it", 'So the constructor can become private', 'So the class can be mutated safely later', "So the value object can have an identity field of its own, such as a database id"], 0, ['value-object', 'ddd', 'invariants']],
];
