import { prisma } from "../lib/prisma"

async function main() {
	console.log('Iniciando o seed...')

	const interesseEsportes = await prisma.interest.create({
		data: { category: 'Sports', name: 'Futebol', icon: '⚽' },
	})

	const interesseMusica = await prisma.interest.create({
		data: { category: 'Music', name: 'Música ao vivo', icon: '🎵' },
	})

	const interesseCulinaria = await prisma.interest.create({
		data: { category: 'Cooking', name: 'Culinária', icon: '🍳' },
	})

	const usuarioPerfilAna = await prisma.user.create({
		data: {
			name: 'Ana Silva',
			email: 'ana.silva@hotpot.com',
			contactInformation: '+55 11 98888-1111',
			password: '123456',
			biometryToken: 'bio_token_ana',
			type: 'PROFILE',
		},
	})

	const usuarioPerfilBruno = await prisma.user.create({
		data: {
			name: 'Bruno Costa',
			email: 'bruno.costa@hotpot.com',
			contactInformation: '+55 11 97777-2222',
			password: '123456',
			biometryToken: 'bio_token_bruno',
			type: 'PROFILE',
		},
	})

	const usuarioEmpresa = await prisma.user.create({
		data: {
			name: 'Eventos SP LTDA',
			email: 'contato@eventossp.com',
			contactInformation: '+55 11 96666-3333',
			password: '123456',
			biometryToken: 'bio_token_empresa',
			type: 'BUSINESS',
		},
	})

	const localizacaoAna = await prisma.realTimeLocation.create({
		data: {
			latitude: -23.55052,
			longitude: -46.633308,
			userId: usuarioPerfilAna.id,
		},
	})

	const localizacaoBruno = await prisma.realTimeLocation.create({
		data: {
			latitude: -23.561684,
			longitude: -46.655981,
			userId: usuarioPerfilBruno.id,
		},
	})

	const perfilAna = await prisma.userProfile.create({
		data: {
			userId: usuarioPerfilAna.id,
			averageMark: 4.8,
			age: 27,
			cpf: '12345678901',
			occupation: 'Designer',
			interests: {
				connect: [{ id: interesseMusica.id }, { id: interesseCulinaria.id }],
			},
		},
	})

	const perfilBruno = await prisma.userProfile.create({
		data: {
			userId: usuarioPerfilBruno.id,
			averageMark: 4.6,
			age: 30,
			cpf: '10987654321',
			occupation: 'Desenvolvedor',
			interests: {
				connect: [{ id: interesseEsportes.id }, { id: interesseMusica.id }],
			},
		},
	})

	const perfilEmpresa = await prisma.businessProfile.create({
		data: {
			userId: usuarioEmpresa.id,
			cnpj: '12345678000199',
			items: ['Palco', 'Som', 'Iluminação'],
		},
	})

	const eventoHangout = await prisma.event.create({
		data: {
			title: 'Encontro no Parque',
			date: new Date('2026-07-20T14:00:00.000Z'),
			description: 'Encontro casual com atividades ao ar livre.',
			status: 'Active',
			type: 'HANGOUT',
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
			hangout: {
				create: {
					privacy: 'Public',
					guestsLimit: 20,
				},
			},
		},
	})

	const eventoSocial = await prisma.event.create({
		data: {
			title: 'Festival Gastronômico',
			date: new Date('2026-08-05T19:30:00.000Z'),
			description: 'Evento social com comidas e música ao vivo.',
			status: 'Approved',
			type: 'SOCIAL',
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
			social: {
				create: {
					capacity: 300,
					ticketPrice: 75.9,
					lots: 3,
					biometryRequired: true,
					idIntegracaoPagamento: 'PAG-INT-0001',
				},
			},
		},
	})

	const solicitacaoAna = await prisma.joinRequest.create({
		data: {
			status: 'Pending',
			date: new Date(),
			userId: usuarioPerfilAna.id,
			eventId: eventoSocial.id,
		},
	})

	const solicitacaoBruno = await prisma.joinRequest.create({
		data: {
			status: 'Approved',
			date: new Date(),
			userId: usuarioPerfilBruno.id,
			eventId: eventoHangout.id,
		},
	})

	console.log('Seed concluído com sucesso!')
	console.log({
		interesseEsportes,
		interesseMusica,
		interesseCulinaria,
		usuarioPerfilAna,
		usuarioPerfilBruno,
		usuarioEmpresa,
		localizacaoAna,
		localizacaoBruno,
		perfilAna,
		perfilBruno,
		perfilEmpresa,
		eventoHangout,
		eventoSocial,
		solicitacaoAna,
		solicitacaoBruno,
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
