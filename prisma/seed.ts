import { prisma } from "../lib/prisma"
import argon2 from "argon2"

// Datas relativas, para que os eventos de exemplo continuem abertos a inscrições
const daquiADias = (dias: number) => new Date(Date.now() + dias * 24 * 60 * 60 * 1000)

async function main() {
	console.log('Iniciando o seed...')
	const senhaHash = await argon2.hash('123456');
	const interesseEsportes = await prisma.interest.create({
		data: { category: 'Sports', name: 'Futebol', icon: '⚽' },
	})

	const interesseMusica = await prisma.interest.create({
		data: { category: 'Music', name: 'Música ao vivo', icon: '🎵' },
	})

	const interesseCulinaria = await prisma.interest.create({
		data: { category: 'Cooking', name: 'Culinária', icon: '🍳' },
	})

	const usuarioAna = await prisma.user.create({
		data: {
			name: 'Ana Silva',
			email: 'ana.silva@hotpot.com',
			contactInformation: '+55 11 98888-1111',
			password: senhaHash,
			biometryToken: 'bio_token_ana',
			type: 'PROFILE',
			age: 27,
			cpf: '12345678901',
			occupation: 'Designer',
			interests: {
				connect: [{ id: interesseMusica.id }, { id: interesseCulinaria.id }],
			},
		},
	})

	const usuarioBruno = await prisma.user.create({
		data: {
			name: 'Bruno Costa',
			email: 'bruno.costa@hotpot.com',
			contactInformation: '+55 11 97777-2222',
			password: senhaHash,
			biometryToken: 'bio_token_bruno',
			type: 'PROFILE',
			age: 30,
			cpf: '10987654321',
			occupation: 'Desenvolvedor',
			interests: {
				connect: [{ id: interesseEsportes.id }, { id: interesseMusica.id }],
			},
		},
	})

	const usuarioEmpresa = await prisma.user.create({
		data: {
			name: 'Eventos SP LTDA',
			email: 'contato@eventossp.com',
			contactInformation: '+55 11 96666-3333',
			password: senhaHash,
			biometryToken: 'bio_token_empresa',
			type: 'BUSINESS',
			cnpj: '12345678000199',
			items: ['Palco', 'Som', 'Iluminação'],
		},
	})

	const localizacaoAna = await prisma.realTimeLocation.create({
		data: {
			latitude: -23.55052,
			longitude: -46.633308,
			userId: usuarioAna.id,
		},
	})

	const localizacaoBruno = await prisma.realTimeLocation.create({
		data: {
			latitude: -23.561684,
			longitude: -46.655981,
			userId: usuarioBruno.id,
		},
	})

	const eventoHangout = await prisma.event.create({
		data: {
			title: 'Encontro no Parque',
			date: daquiADias(30),
			description: 'Encontro casual com atividades ao ar livre.',
			status: 'Active',
			type: 'HANGOUT',
			organizer: { connect: { id: usuarioAna.id } },
			privacy: 'Public',
			guestsLimit: 20,
			interests: {
				connect: [{ id: interesseEsportes.id }, { id: interesseMusica.id }],
			},
			address: {
				create: {
					street: 'Av. Paulista',
					city: 'São Paulo',
					state: 'SP',
					country: 'Brasil',
					cep: '01311-000',
					number: '1000',
				},
			},
		},
	})

	const eventoSocial = await prisma.event.create({
		data: {
			title: 'Festival Gastronômico',
			date: daquiADias(45),
			description: 'Evento social com comidas e música ao vivo.',
			status: 'Approved',
			type: 'SOCIAL',
			organizer: { connect: { id: usuarioEmpresa.id } },
			privacy: 'Private',
			ticketPrice: 75.9,
			lots: 3,
			biometryRequired: true,
			idIntegracaoPagamento: 'PAG-INT-0001',
			interests: {
				connect: [{ id: interesseCulinaria.id }, { id: interesseMusica.id }],
			},
			address: {
				create: {
					street: 'Rua Augusta',
					city: 'São Paulo',
					state: 'SP',
					country: 'Brasil',
					cep: '01305-100',
					number: '450',
				},
			},
		},
	})

	const solicitacaoAna = await prisma.joinRequest.create({
		data: {
			status: 'Pending',
			date: new Date(),
			userId: usuarioAna.id,
			eventId: eventoSocial.id,
		},
	})

	const solicitacaoBruno = await prisma.joinRequest.create({
		data: {
			status: 'Approved',
			date: new Date(),
			userId: usuarioBruno.id,
			eventId: eventoHangout.id,
		},
	})

	const notificacaoAna = await prisma.notification.create({
		data: {
			title: 'Solicitação de evento',
			content: 'Sua solicitação para o Festival Gastronômico foi recebida',
			type: 'Invitation',
			userId: usuarioAna.id,
		},
	})

	const ticketBruno = await prisma.eventTicket.create({
		data: {
			code: 'TICKET-001-BRUNO',
			status: 'Purchased',
			pricePaid: 75.9,
			userId: usuarioBruno.id,
			eventId: eventoHangout.id,
		},
	})

	const comentarioAna = await prisma.comment.create({
		data: {
			content: 'Adorei o evento, foi incrível!',
			authorId: usuarioAna.id,
			eventId: eventoHangout.id,
		},
	})

	const avaliacaoBruno = await prisma.review.create({
		data: {
			rating: 5,
			comment: 'Ana foi uma ótima anfitriã!',
			reviewerId: usuarioBruno.id,
			reviewedUserId: usuarioAna.id,
			eventId: eventoHangout.id,
		},
	})

	const mensagem = await prisma.message.create({
		data: {
			content: 'Olá Ana, tudo bem?',
			senderId: usuarioBruno.id,
			receiverId: usuarioAna.id,
		},
	})

	console.log('Seed concluído com sucesso!')
	console.log({
		interesseEsportes,
		interesseMusica,
		interesseCulinaria,
		usuarioAna,
		usuarioBruno,
		usuarioEmpresa,
		localizacaoAna,
		localizacaoBruno,
		eventoHangout,
		eventoSocial,
		solicitacaoAna,
		solicitacaoBruno,
		notificacaoAna,
		ticketBruno,
		comentarioAna,
		avaliacaoBruno,
		mensagem,
	})
}

main()
	.catch((e) => {
		console.error('Erro no seed:', e)
		process.exit(1)
	})
	.finally(async () => {
		await prisma.$disconnect()
		console.log('Seed finalizado!')
	})
