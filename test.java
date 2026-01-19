public class Taschenrechner {

    // Methode für Addition
    public double addieren(double a, double b) {
        return a + b;
    }

    // Methode für Subtraktion
    public double subtrahieren(double a, double b) {
        return a - b;
    }

    // Methode für Multiplikation
    public double multiplizieren(double a, double b) {
        return a * b;
    }

    // Methode für Division
    public double dividieren(double a, double b) {
        if (b == 0) {
            throw new IllegalArgumentException("Division durch Null ist nicht erlaubt!");
        }
        return a / b;
    }

    // Hauptprogramm zum Testen
    public static void main(String[] args) {
        Taschenrechner rechner = new Taschenrechner();

        double zahl1 = 10;
        double zahl2 = 5;

        System.out.println("Addition: " + rechner.addieren(zahl1, zahl2));
        System.out.println("Subtraktion: " + rechner.subtrahieren(zahl1, zahl2));
        System.out.println("Multiplikation: " + rechner.multiplizieren(zahl1, zahl2));
        System.out.println("Division: " + rechner.dividieren(zahl1, zahl2));
    }
}