import { useState } from "react";

export function RsvpForm() {
  const [submitted, setSubmitted] = useState(false);
  const [attend, setAttend] = useState<"yes" | "no" | null>(null);

  if (submitted) {
    return (
      <div className="text-center fade-up">
        <p className="font-display italic text-2xl md:text-3xl text-ivory leading-relaxed">
          Your blossom is saved.<br />We cannot wait to see you. 🌸
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
      className="mx-auto max-w-md w-full space-y-8 text-ivory"
    >
      {(["Full Name", "Number of Guests", "Any Dietary Notes"] as const).map((label, i) => (
        <div key={label}>
          <label className="label-caps block text-ivory/60 mb-2">{label}</label>
          <input
            required={i === 0}
            type={i === 1 ? "number" : "text"}
            min={i === 1 ? 1 : undefined}
            className="w-full bg-transparent border-0 border-b border-ivory/30 focus:border-blossom focus:outline-none py-2 text-ivory font-body placeholder-ivory/30 transition-colors"
          />
        </div>
      ))}

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        {([
          { v: "yes", t: "Honoured to Attend 🌸" },
          { v: "no", t: "With Warmest Regrets 🎋" },
        ] as const).map((o) => (
          <button
            type="button"
            key={o.v}
            onClick={() => setAttend(o.v)}
            className={`flex-1 rounded-full px-5 py-3 text-sm border transition-all ${
              attend === o.v
                ? "bg-ivory text-sage border-ivory"
                : "border-ivory/40 text-ivory hover:border-ivory"
            }`}
          >
            {o.t}
          </button>
        ))}
      </div>

      <div className="text-center pt-4">
        <button
          type="submit"
          className="label-caps border border-ivory/60 px-10 py-3 text-ivory hover:bg-ivory hover:text-sage transition-colors"
        >
          Confirm
        </button>
      </div>
    </form>
  );
}
