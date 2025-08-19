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
  			// Red White Grey Colors
  			'glass-primary': 'var(--glass-primary)',
  			'glass-secondary': 'var(--glass-secondary)',
  			'glass-accent': 'var(--glass-accent)',
  			'glass-accent-light': 'var(--glass-accent-light)',
  			'glass-red': 'var(--glass-red)',
  			'glass-red-light': 'var(--glass-red-light)',
  			'glass-white': 'var(--glass-white)',
  			'glass-grey': 'var(--glass-grey)',
  			'glass-grey-light': 'var(--glass-grey-light)',
  			'glass-grey-dark': 'var(--glass-grey-dark)',
  			'glass-bg-primary': 'var(--glass-bg-primary)',
  			'glass-bg-secondary': 'var(--glass-bg-secondary)',
  			'glass-bg-card': 'var(--glass-bg-card)',
  			'glass-text-primary': 'var(--glass-text-primary)',
  			'glass-text-secondary': 'var(--glass-text-secondary)',
  			'glass-text-light': 'var(--glass-text-light)',
  			'glass-text-muted': 'var(--glass-text-muted)',
  			'glass-border': 'var(--glass-border)',
  			'glass-border-light': 'var(--glass-border-light)',
  			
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
  			'gentle-pulse': {
  				'0%, 100%': { 
  					boxShadow: '0 0 20px rgba(239, 68, 68, 0.3)' 
  				},
  				'50%': { 
  					boxShadow: '0 0 30px rgba(239, 68, 68, 0.5)' 
  				}
  			},
  			'shimmer': {
  				'0%': { backgroundPosition: '-200% 0' },
  				'100%': { backgroundPosition: '200% 0' }
  			},
  			'gradient-shift': {
  				'0%, 100%': { backgroundPosition: '0% 50%' },
  				'50%': { backgroundPosition: '100% 50%' }
  			},
  			'glass-breathe': {
  				'0%, 100%': { opacity: '0.7' },
  				'50%': { opacity: '1' }
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			'float': 'float 4s ease-in-out infinite',
  			'gentle-pulse': 'gentle-pulse 3s ease-in-out infinite',
  			'shimmer': 'shimmer 2s infinite',
  			'gradient-shift': 'gradient-shift 4s ease infinite',
  			'glass-breathe': 'glass-breathe 4s ease-in-out infinite'
  		},
  		backdropBlur: {
  			'xs': '2px',
  		},
  		fontFamily: {
  			'glass': ['Poppins', 'sans-serif']
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};