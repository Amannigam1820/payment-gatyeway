import PaymentForm from "@/components/PaymentForm";
import ThemeToggle from "@/components/ThemeToggle";
import TransactionHistory from "@/components/TransactionHistory";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden p-4 transition-colors duration-500 md:p-8">
      <ThemeToggle />
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float-slow absolute -left-24 -top-24 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-500/20" />
        <div className="animate-float-medium absolute right-0 top-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/20" />
        <div className="animate-float-fast absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-fuchsia-400/20 blur-3xl dark:bg-fuchsia-500/20" />
      </div>
      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <section>
          <h1 className="mb-4 bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-600 bg-clip-text text-3xl font-extrabold text-transparent">
            Payment Gateway
          </h1>
          <PaymentForm />
        </section>
        <section className="lg:sticky lg:top-8">
          <TransactionHistory />
        </section>
      </div>
    </main>
  );
}
