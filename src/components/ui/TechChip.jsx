import { motion } from 'motion/react';

import { Chip } from './Chip.jsx';
import { TechIcon } from './TechIcon.jsx';
import { DURATION_FAST } from '../../constants/motion.js';

export function TechChip({ name, className }) {
  return (
    <Chip className={className}>
      <motion.span
        className="mr-1.5 -ml-0.5 inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center"
        whileHover={{ scale: 1.2 }}
        transition={{ duration: DURATION_FAST }}
      >
        <TechIcon name={name} className="h-full w-full" />
      </motion.span>
      {name}
    </Chip>
  );
}
