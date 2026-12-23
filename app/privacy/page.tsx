import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import config from "@/lib/config"
import { LEGAL_VERSION_LABEL } from "@/lib/consent"
import { PrivacyBody } from "@/components/legal-pages"

export const metadata = {
  title: `Privacy Policy | ${process.env.COMPANY_NAME ?? "Home Buyers"}`,
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gray-50" style={{ ["--brand-accent" as string]: config.accentColor }}>
      <Header
        companyName={config.companyName}
        phoneDisplay={config.phoneDisplay}
        phoneHref={config.phoneHref}
        logoUrl={config.logoUrl}
        headerBgColor={config.headerBgColor}
      />
      <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{config.companyName} Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-10">Last updated: {LEGAL_VERSION_LABEL}</p>
        <PrivacyBody companyName={config.companyName} phoneDisplay={config.phoneDisplay} phoneHref={config.phoneHref} />
      </div>
      <Footer
        companyName={config.companyName}
        phoneDisplay={config.phoneDisplay}
        phoneHref={config.phoneHref}
        privacyPolicyUrl={config.privacyPolicyUrl}
        termsUrl={config.termsUrl}
      />
    </main>
  )
}