import React from 'react'
import Link from 'next/link'
import styles from './styles.module.css'


function Footer() {
  return (
    <footer className={styles.footer}>
      Made with ✨ Berk & Sude ✨
      <Link href="https://github.com/BerkErkoyuncu96" target='_blank'> Github </Link>
      <Link href="https://www.linkedin.com/in/berk-erkoyuncu-8394b6223/?original_referer=https%3A%2F%2Fwww%2Egoogle%2Ecom%2F&originalSubdomain=tr" target='_blank'> Linkedln </Link>
      <Link href="https://www.instagram.com/accounts/login/?next=%2Fberk_erkync%2F&source=omni_redirect"> İnstagram</Link>
    </footer>
  )
}

export default Footer