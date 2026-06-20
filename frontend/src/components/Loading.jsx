import { motion } from 'framer-motion'

const Loading = ({ fullScreen = false, size = 'md' }) => {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' }

  const spinner = (
    <div className="flex flex-col items-center gap-4">
      <div
        className={`${sizes[size]} border-2 border-zinc-700 border-t-gold rounded-full animate-spin`}
      />
      {size === 'lg' && (
        <p className="font-mono text-xs tracking-[0.3em] uppercase text-zinc-500">
          Loading
        </p>
      )}
    </div>
  )

  if (fullScreen) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-primary flex items-center justify-center z-50"
      >
        <div className="flex flex-col items-center gap-6">
          <span className="font-display text-2xl tracking-[0.4em] uppercase text-off-white">
            AIMOR
          </span>
          {spinner}
        </div>
      </motion.div>
    )
  }

  return spinner
}

export default Loading
