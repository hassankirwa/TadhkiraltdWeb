import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToId } from './scroll.js'

// Go to a home-page section from anywhere on the site.
export default function useGoTo() {
  const location = useLocation()
  const navigate = useNavigate()
  return useCallback(
    (id) => {
      if (location.pathname === '/') scrollToId(id)
      else navigate('/', { state: { scrollTo: id } })
    },
    [location.pathname, navigate],
  )
}
