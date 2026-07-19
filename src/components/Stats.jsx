import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  {
    number: 5,
    suffix: "",
    title: "Projects",
  },
  {
    number: 4,
    suffix: "",
    title: "Certifications",
  },
  {
    number: 15,
    suffix: "+",
    title: "Technologies",
  },
  {
    number: 50,
    suffix: "K+",
    title: "Rows Analyzed",
  },
];

function Stats() {
  return (
    <section className="bg-slate-900 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="rounded-2xl bg-slate-950 border border-slate-800 p-8 text-center"
            >
              <h2 className="text-5xl font-black text-cyan-400">
  <AnimatedCounter end={item.number} />
  {item.suffix}
</h2>

              <p className="mt-4 text-slate-400">
                {item.title}
              </p>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;