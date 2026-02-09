import { ArrowLeft } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { siteConfig } from "@/data/content";

const PrivacyPolicy = () => {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-custom">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar para a página inicial
          </a>

          <article className="prose prose-lg max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-8">
              Política de Privacidade
            </h1>

            <p className="text-muted-foreground">
              Última atualização: {new Date().toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}
            </p>

            <h2 className="text-xl font-heading font-semibold text-foreground mt-8 mb-4">
              1. Informações que Coletamos
            </h2>
            <p className="text-foreground/80">
              O {siteConfig.name} coleta apenas as informações necessárias para prestar nossos serviços de banho, tosa e cuidados para pets. Isso inclui:
            </p>
            <ul className="text-foreground/80">
              <li>Nome do responsável (tutor)</li>
              <li>Número de telefone/WhatsApp para contato</li>
              <li>Bairro para organização de atendimento e leva e traz</li>
              <li>Informações sobre o pet (tipo, porte, raça)</li>
              <li>Preferências de agendamento</li>
            </ul>

            <h2 className="text-xl font-heading font-semibold text-foreground mt-8 mb-4">
              2. Como Usamos suas Informações
            </h2>
            <p className="text-foreground/80">
              Utilizamos as informações coletadas exclusivamente para:
            </p>
            <ul className="text-foreground/80">
              <li>Entrar em contato para confirmação de agendamentos</li>
              <li>Prestar os serviços solicitados</li>
              <li>Organizar o serviço de leva e traz</li>
              <li>Enviar lembretes de agendamento</li>
              <li>Melhorar nossos serviços</li>
            </ul>

            <h2 className="text-xl font-heading font-semibold text-foreground mt-8 mb-4">
              3. Compartilhamento de Dados
            </h2>
            <p className="text-foreground/80">
              Não vendemos, alugamos ou compartilhamos suas informações pessoais com terceiros para fins de marketing. Seus dados são utilizados exclusivamente para a prestação de nossos serviços.
            </p>

            <h2 className="text-xl font-heading font-semibold text-foreground mt-8 mb-4">
              4. Segurança
            </h2>
            <p className="text-foreground/80">
              Implementamos medidas de segurança para proteger suas informações pessoais contra acesso não autorizado, alteração, divulgação ou destruição.
            </p>

            <h2 className="text-xl font-heading font-semibold text-foreground mt-8 mb-4">
              5. Seus Direitos
            </h2>
            <p className="text-foreground/80">
              De acordo com a Lei Geral de Proteção de Dados (LGPD), você tem direito a:
            </p>
            <ul className="text-foreground/80">
              <li>Acessar seus dados pessoais</li>
              <li>Corrigir dados incompletos ou desatualizados</li>
              <li>Solicitar a exclusão de seus dados</li>
              <li>Revogar consentimento a qualquer momento</li>
            </ul>

            <h2 className="text-xl font-heading font-semibold text-foreground mt-8 mb-4">
              6. Cookies
            </h2>
            <p className="text-foreground/80">
              Este site pode utilizar cookies para melhorar a experiência do usuário. Cookies são pequenos arquivos de texto armazenados em seu dispositivo que nos ajudam a entender como você usa o site.
            </p>

            <h2 className="text-xl font-heading font-semibold text-foreground mt-8 mb-4">
              7. Alterações nesta Política
            </h2>
            <p className="text-foreground/80">
              Podemos atualizar esta política periodicamente. Recomendamos que você revise esta página regularmente para se manter informado sobre como estamos protegendo suas informações.
            </p>

            <h2 className="text-xl font-heading font-semibold text-foreground mt-8 mb-4">
              8. Contato
            </h2>
            <p className="text-foreground/80">
              Se você tiver dúvidas sobre esta Política de Privacidade ou sobre o tratamento de seus dados, entre em contato conosco:
            </p>
            <ul className="text-foreground/80">
              <li>WhatsApp: {siteConfig.phone}</li>
              <li>E-mail: {siteConfig.email}</li>
              <li>Endereço: {siteConfig.address.street}, {siteConfig.address.neighborhood}, {siteConfig.address.city} - {siteConfig.address.state}</li>
            </ul>
          </article>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
};

export default PrivacyPolicy;
