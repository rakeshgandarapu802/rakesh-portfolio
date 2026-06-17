import { useInView } from '../hooks/useInView.js'

/**
 * Wraps any block of content and fades/slides it up the first time it
 * scrolls into the viewport. Pass `as` to render a tag other than div,
 * and `className` to add extra styling on top of the base reveal class.
 */
export default function Reveal({ children, as: Tag = 'div', className = '', ...rest }) {
  const [ref, inView] = useInView()

  return (
    <Tag ref={ref} className={`reveal ${inView ? 'visible' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}
