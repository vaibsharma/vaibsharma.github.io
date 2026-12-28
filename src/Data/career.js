// Newest first. Months are 1-12; leave `end` out for a current role.
export const career = [
    {
        id: 'uber',
        name: 'Uber',
        role: 'Software Engineer',
        start: [2024, 4],
        points: [
            'GenAI products for growth and marketing.',
            'The platform that computes metrics for experiments at scale.'
        ]
    },
    {
        id: 'udaan',
        name: 'Udaan',
        role: 'SDE 2, then SDE 3',
        start: [2021, 12],
        end: [2024, 4],
        points: [
            'Led PerceptPixel end to end: real-time image transformation, storage, CDN delivery, access control, and usage-based billing.',
            'Replaced third-party image, storage, and CDN systems, saving $60k a year.',
            'Set up zero-downtime Kubernetes deployments, monitoring, and alerting.',
            'Mentored engineers on code quality, deployment, and architecture.'
        ],
        link: { url: 'https://perceptpixel.com', text: 'perceptpixel.com' }
    },
    {
        id: 'solid',
        name: 'Solid',
        role: 'Software Engineer II, remote',
        start: [2021, 7],
        end: [2021, 12],
        points: ['Six months on a fully remote team.']
    },
    {
        id: 'unacademy',
        name: 'Unacademy',
        role: 'Software Engineer',
        start: [2019, 6],
        end: [2021, 7],
        points: [
            'Worked on building the live class platform and web streaming infrastructure for Unacademy Plus.',
            'Used WebRTC, WebSockets, and FFmpeg, with Opus audio and VP8/VP9 video.'
        ]
    },
    {
        id: 'cuemath',
        name: 'Cuemath',
        role: 'Software Engineer Intern',
        start: [2018, 6],
        end: [2018, 8],
        points: ['Backend services and the teacher and parent mobile apps, including voice OTP sign-in.']
    },
    {
        id: 'gsoc',
        name: 'Google Summer of Code',
        role: 'Student, then mentor, AOSSIE',
        start: [2017, 2],
        end: [2018, 9],
        points: [
            'Built the REST APIs for Carbon Footprint and worked on its browser extension.',
            'Came back the next year to mentor students.'
        ],
        link: {
            url: 'https://summerofcode.withgoogle.com/archive/2017/projects/5159879488569344',
            text: '2017 project'
        }
    }
];
