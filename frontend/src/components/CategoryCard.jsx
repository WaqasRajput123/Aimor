import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

const CATEGORY_IMAGES = {
  Hoodies:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWtU4NUw1rbsaVXGV2B3IKoled-JUayuHEDg&s",
  "Oversized T-Shirts":
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
  Sweatshirts:
    "https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=600&q=80",
  Tracksuits:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiMilI7a5wJ3s65xz3bLcBNRwXfJlWfjcChg&s",
};

const CategoryCard = ({ name, index = 0 }) => {
  const image = CATEGORY_IMAGES[name] || CATEGORY_IMAGES["Hoodies"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden aspect-square bg-zinc-900 cursor-pointer"
    >
      <Link
        to={`/shop?category=${encodeURIComponent(name)}`}
        className="block h-full"
      >
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/20 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-end p-6">
          <h3 className="font-display text-xl font-bold text-off-white text-center mb-2">
            {name}
          </h3>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-gold text-xs tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            Shop Now <FiArrowRight size={12} />
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
