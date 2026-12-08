import type { Config } from "tailwindcss"

// eslint-disable-next-line @typescript-eslint/no-require-imports
const designPreset = require("@trade-automata/design/tailwind-preset")

const config: Config = {
	presets: [designPreset],
	darkMode: ["class"],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				sans: ["var(--font-gantari)", "sans-serif"],
			},
			colors: {
				success: {
					DEFAULT: 'hsl(142, 76%, 36%)',
					foreground: 'hsl(138, 76%, 97%)'
				},
				error: {
					DEFAULT: 'hsl(0, 84%, 60%)',
					foreground: 'hsl(0, 86%, 97%)'
				}
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
}

export default config
