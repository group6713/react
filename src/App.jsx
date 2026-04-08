import { useState } from 'react'
import { useForm } from 'react-hook-form'
import styles from './App.module.css'

function getStrength(pass = '') {
  let s = 0
  if (pass.length >= 8) s++
  if (/[A-Z]/.test(pass)) s++
  if (/[0-9]/.test(pass)) s++
  if (/[^A-Za-z0-9]/.test(pass)) s++
  return s
}

const strengthLabels = ['', 'Juda zaif', "Zaif", "O'rtacha", 'Kuchli']
const strengthColors = ['', '#f43f5e', '#f97316', '#eab308', '#10b981']

export default function App() {
  const [submitted, setSubmitted] = useState(null)
  const [loading, setLoading] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
    reset,
  } = useForm({ mode: 'onChange' })

  const password = watch('password', '')
  const username = watch('username', '')
  const email = watch('email', '')
  const strength = getStrength(password)

  const onSubmit = async (data) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(data)
  }

  if (submitted) {
    return (
      <div className={styles.wrapper}>
        <div className={`${styles.card} ${styles.successCard}`}>
          <div className={styles.successIcon}>✓</div>
          <h2 className={styles.successTitle}>Muvaffaqiyatli!</h2>
          <p className={styles.successSub}>Ro'yxatdan o'tish yakunlandi.</p>
          <div className={styles.dataPreview}>
            {[
              ["Ism", submitted.fullName],
              ["Foydalanuvchi", "@" + submitted.username],
              ["Email", submitted.email],
              ["Rol", submitted.role],
              ["Parol", "••••••••"],
            ].map(([k, v]) => (
              <div className={styles.dataRow} key={k}>
                <span className={styles.dataKey}>{k}</span>
                <span className={styles.dataVal}>{v}</span>
              </div>
            ))}
          </div>
          <button className={styles.resetBtn} onClick={() => { setSubmitted(null); reset() }}>
            ← Qaytish
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <span className={styles.badge}>⚡ React Hook Form</span>
        <h1 className={styles.title}>Ro'yxatdan O'tish</h1>
        <p className={styles.subtitle}>
          Barcha maydonlar validatsiya bilan himoyalangan.
        </p>

        {/* Live watch panel */}
        <div className={styles.watchPanel}>
          <div className={styles.watchTitle}>🔍 useWatch — real vaqt</div>
          <div className={styles.watchRow}><span>username:</span><span>{username || '—'}</span></div>
          <div className={styles.watchRow}><span>email:</span><span>{email || '—'}</span></div>
          <div className={styles.watchRow}><span>isValid:</span><span>{isValid ? '✓ true' : '✗ false'}</span></div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Full Name */}
          <div className={styles.field}>
            <label>To'liq Ism</label>
            <input
              placeholder="Abdullayev Jasur"
              className={errors.fullName ? styles.errorInput : ''}
              {...register('fullName', {
                required: "Ism majburiy",
                minLength: { value: 3, message: "Kamida 3 ta harf" },
                pattern: { value: /^[A-Za-zА-Яа-яÀ-ÿ\s']+$/u, message: "Faqat harflar" },
              })}
            />
            {errors.fullName && <p className={styles.errorMsg}>⚠ {errors.fullName.message}</p>}
          </div>

          {/* Username + Role */}
          <div className={styles.row}>
            <div className={styles.field}>
              <label>Username</label>
              <input
                placeholder="jasur_dev"
                className={errors.username ? styles.errorInput : ''}
                {...register('username', {
                  required: "Majburiy",
                  minLength: { value: 3, message: "Kamida 3" },
                  maxLength: { value: 20, message: "Ko'pi 20" },
                  pattern: { value: /^[a-z0-9_]+$/, message: "Faqat a-z, 0-9, _" },
                })}
              />
              {errors.username && <p className={styles.errorMsg}>⚠ {errors.username.message}</p>}
            </div>

            <div className={styles.field}>
              <label>Rol</label>
              <select
                className={errors.role ? styles.errorInput : ''}
                defaultValue=""
                {...register('role', { required: "Rolni tanlang" })}
              >
                <option value="" disabled>Tanlang...</option>
                <option value="developer">Developer</option>
                <option value="designer">Designer</option>
                <option value="manager">Manager</option>
                <option value="student">Talaba</option>
              </select>
              {errors.role && <p className={styles.errorMsg}>⚠ {errors.role.message}</p>}
            </div>
          </div>

          {/* Email */}
          <div className={styles.field}>
            <label>Email</label>
            <input
              type="email"
              placeholder="jasur@example.com"
              className={errors.email ? styles.errorInput : ''}
              {...register('email', {
                required: "Email majburiy",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Noto'g'ri email" },
              })}
            />
            {errors.email && <p className={styles.errorMsg}>⚠ {errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className={styles.field}>
            <label>Parol</label>
            <input
              type="password"
              placeholder="••••••••"
              className={errors.password ? styles.errorInput : ''}
              {...register('password', {
                required: "Parol majburiy",
                minLength: { value: 8, message: "Kamida 8 ta belgi" },
                validate: {
                  hasUpper: (v) => /[A-Z]/.test(v) || "Kamida 1 katta harf",
                  hasNumber: (v) => /[0-9]/.test(v) || "Kamida 1 raqam",
                },
              })}
            />
            {password && (
              <>
                <div className={styles.strengthBar}>
                  <div
                    className={styles.strengthFill}
                    style={{
                      width: `${(strength / 4) * 100}%`,
                      background: strengthColors[strength],
                    }}
                  />
                </div>
                <p className={styles.strengthLabel} style={{ color: strengthColors[strength] }}>
                  {strengthLabels[strength]}
                </p>
              </>
            )}
            {errors.password && <p className={styles.errorMsg}>⚠ {errors.password.message}</p>}
          </div>

          {/* Terms */}
          <div className={styles.field}>
            <div className={styles.checkboxGroup}>
              <input
                type="checkbox"
                id="terms"
                {...register('terms', { required: "Shartlarni qabul qiling" })}
              />
              <span>
                <a href="#">Foydalanish shartlari</a> va <a href="#">Maxfiylik siyosati</a>ni qabul qilaman
              </span>
            </div>
            {errors.terms && <p className={styles.errorMsg}>⚠ {errors.terms.message}</p>}
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading || !isValid}>
            {loading
              ? <><span className={styles.spinner} /> Tekshirilmoqda...</>
              : "Ro'yxatdan O'tish →"
            }
          </button>
        </form>
      </div>
    </div>
  )
}
