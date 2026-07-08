import { CustomerMark } from "./logo-mark";

const CUSTOMERS = [
  "Corven",
  "Feldspar",
  "Halden",
  "Norwood",
  "Tessellate",
  "Ashgrove",
] as const;

export function LogoWall() {
  return (
    <section id="customers" className="border-b border-border py-14">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-sm text-muted">
          Used by operations teams at
        </p>
        <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {CUSTOMERS.map((name) => (
            <div key={name} className="flex justify-center">
              <CustomerMark name={name} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
