"use client";

import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export function FAQ() {
	const [openItems, setOpenItems] = useState<number[]>([]);

	const toggleItem = (index: number) => {
		setOpenItems((prev) =>
			prev.includes(index)
				? prev.filter((item) => item !== index)
				: [...prev, index],
		);
	};

	const faqs = [
		{
			question: "Quanto tempo leva para entregar meu projeto?",
			answer:
				"O prazo de entrega varia conforme a complexidade do projeto. Protótipos simples: 2-3 dias úteis. Projetos complexos: 5-7 dias úteis. Produções em série: 1-2 semanas. Sempre informamos o prazo exato após análise do seu arquivo.",
		},
		{
			question: "Quais materiais vocês utilizam?",
			answer:
				"Trabalhamos com diversos materiais: PLA (básico), ABS (resistente), PETG (transparente), TPU (flexível), Nylon (técnico), e materiais especiais como madeira, metal e cerâmica. Escolhemos o material ideal baseado nas especificações do seu projeto.",
		},
		{
			question: "Vocês fazem o design das peças?",
			answer:
				"Sim! Nossa equipe de engenheiros e designers pode criar o projeto 3D a partir do seu conceito, esboço ou descrição. Também oferecemos consultoria técnica para otimizar o design para impressão 3D.",
		},
		{
			question: "Qual é o tamanho máximo que vocês conseguem imprimir?",
			answer:
				"Nossas impressoras têm área de impressão de até 300x300x400mm. Para peças maiores, podemos dividir em partes menores e montar posteriormente, ou utilizar técnicas especiais de impressão.",
		},
		{
			question: "Como funciona o processo de orçamento?",
			answer:
				"Envie seu arquivo STL ou descreva seu projeto. Analisamos os requisitos, material necessário, tempo de impressão e acabamento. Em até 24h enviamos um orçamento detalhado com prazo de entrega.",
		},
		{
			question: "Vocês oferecem garantia?",
			answer:
				"Sim! Oferecemos garantia de 30 dias para peças simples e até 90 dias para projetos complexos. Cobrimos defeitos de fabricação e problemas de qualidade. A garantia não cobre danos por uso inadequado.",
		},
		{
			question: "Posso acompanhar o progresso da minha impressão?",
			answer:
				"Claro! Enviamos fotos do progresso durante a impressão e mantemos você informado sobre cada etapa. Para projetos grandes, oferecemos relatórios diários de progresso.",
		},
		{
			question: "Vocês fazem acabamentos especiais?",
			answer:
				"Sim! Oferecemos diversos acabamentos: lixamento, pintura, polimento, tratamento químico, metalização, e acabamentos especiais como texturas e cores personalizadas.",
		},
		{
			question: "Qual é o custo mínimo para um projeto?",
			answer:
				"Nosso projeto mínimo é de R$ 50,00. Isso inclui peças simples em PLA com acabamento básico. Para projetos maiores, oferecemos descontos progressivos conforme o volume.",
		},
		{
			question: "Vocês atendem empresas e startups?",
			answer:
				"Sim! Temos planos especiais para empresas, startups e desenvolvedores. Oferecemos descontos por volume, suporte prioritário, consultoria técnica e condições especiais de pagamento.",
		},
	];

	return (
		<section id="faq" className="py-20 lg:py-32 bg-background">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center space-y-6 mb-16">
					<h2 className="text-3xl lg:text-6xl font-bold text-balance">
						Dúvidas <span className="text-primary">Frequentes</span>
					</h2>
					<p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto leading-relaxed">
						Encontre respostas para as perguntas mais comuns sobre nossos
						serviços de impressão 3D.
					</p>
				</div>

				<div className="max-w-4xl mx-auto space-y-4">
					{faqs.map((faq) => (
						<Card
							key={faq.question}
							className="group hover:shadow-lg transition-all duration-300 cursor-pointer"
							onClick={() => toggleItem(faqs.indexOf(faq))}
						>
							<CardContent className="p-6">
								<div className="flex items-center justify-between">
									<h3 className="text-lg font-semibold text-left pr-4">
										{faq.question}
									</h3>
									<div className="flex-shrink-0">
										{openItems.includes(faqs.indexOf(faq)) ? (
											<ChevronUp className="w-5 h-5 text-primary" />
										) : (
											<ChevronDown className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
										)}
									</div>
								</div>

								{openItems.includes(faqs.indexOf(faq)) && (
									<div className="mt-4 pt-4 border-t border-border">
										<p className="text-muted-foreground leading-relaxed">
											{faq.answer}
										</p>
									</div>
								)}
							</CardContent>
						</Card>
					))}
				</div>

				{/* Contact CTA */}
				<div className="text-center mt-16">
					<div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-3xl p-8 lg:p-12">
						<h3 className="text-2xl lg:text-4xl font-bold mb-4">
							Ainda tem dúvidas?
						</h3>
						<p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
							Nossa equipe está pronta para esclarecer qualquer dúvida e ajudar
							você a escolher a melhor solução para seu projeto.
						</p>
						<div className="flex flex-col sm:flex-row gap-4 justify-center">
							<button
								type="button"
								className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
							>
								Falar com Especialista
							</button>
							<button
								type="button"
								className="border border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
							>
								Enviar E-mail
							</button>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
