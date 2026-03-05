import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import "../../styles/login-page.css"
import { LoginForm } from "../../components/login-form"

export default function LoginPage() {
  return (
    <div className="login-page">
      <div className="login-page__form-col">
        <Link href="/" className="login-page__brand">
          <ArrowLeft size={18} className="login-page__brand-icon" aria-hidden />
          Quay lại
        </Link>
        <div className="login-page__form-wrap">
          <div className="login-page__form-inner">
            <LoginForm />
          </div>
        </div>
      </div>
      <div className="login-page__img-col">
        <img
          src="/assets/images/ca7b7b2950b23da53a36db3c4bfe9236.jpg"
          alt=""
        />
      </div>
    </div>
  )
}
