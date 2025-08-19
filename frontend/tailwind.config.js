/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
  	extend: {
  		colors: {
  			// Cyberpunk Colors
  			'cyber-primary': 'var(--cyber-primary)',
  			'cyber-secondary': 'var(--cyber-secondary)',
  			'cyber-accent': 'var(--cyber-accent)',
  			'cyber-purple': 'var(--cyber-purple)',
  			'cyber-blue': 'var(--cyber-blue)',
  			'cyber-pink': 'var(--cyber-pink)',
  			'cyber-yellow': 'var(--cyber-yellow)',
  			'cyber-dark': 'var(--cyber-dark)',
  			'cyber-dark-light': 'var(--cyber-dark-light)',
  			'cyber-dark-accent': 'var(--cyber-dark-accent)',
  			'cyber-text-primary': 'var(--cyber-text-primary)',
  			'cyber-text-secondary': 'var(--cyber-text-secondary)',
  			'cyber-text-muted': 'var(--cyber-text-muted)',
  			
  			// Shadcn Colors
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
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
  			},
  			'float': {
  				'0%, 100%': { transform: 'translateY(0px)' },
  				'50%': { transform: 'translateY(-20px)' }
  			},
  			'pulse-glow': {
  				'0%, 100%': { 
  					boxShadow: '0 0 20px var(--cyber-primary), 0 0 40px var(--cyber-primary)' 
  				},
  				'50%': { 
  					boxShadow: '0 0 40px var(--cyber-primary), 0 0 80px var(--cyber-primary)' 
  				}
  			},
  			'cyber-scan': {
  				'0%': { transform: 'translateX(-100%)' },
  				'100%': { transform: 'translateX(100vw)' }
  			},
  			'matrix-rain': {
  				'0%': { transform: 'translateY(-100vh)', opacity: '0' },
  				'10%': { opacity: '1' },
  				'90%': { opacity: '1' },
  				'100%': { transform: 'translateY(100vh)', opacity: '0' }
  			},
  			'gradient-shift': {
  				'0%, 100%': { backgroundPosition: '0% 50%' },
  				'50%': { backgroundPosition: '100% 50%' }
  			},
  			'neon-flicker': {
  				'0%, 100%': { opacity: '1' },
  				'50%': { opacity: '0.8' },
  				'75%': { opacity: '0.9' }
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'float': 'float 4s ease-in-out infinite',
  			'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
  			'cyber-scan': 'cyber-scan 3s linear infinite',
  			'matrix-rain': 'matrix-rain 4s linear infinite',
  			'gradient-shift': 'gradient-shift 4s ease infinite',
  			'neon-flicker': 'neon-flicker 3s ease-in-out infinite'
  		},
  		backdropBlur: {
  			'xs': '2px',
  		},
  		fontFamily: {
  			'cyber': ['Orbitron', 'monospace']
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};