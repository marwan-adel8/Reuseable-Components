import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// تم إزالة جميع عبارات الاستيراد الخارجية لحل مشاكل المسارات

// ==================================================================
// 📂 UTILITY COMPONENTS (المكونات المساعدة)
// ==================================================================

/**
 * CodeBlock - عارض الكود مع زر النسخ
 */
const CodeBlock = ({ code }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = useCallback(() => {
    // Fallback copy mechanism for iframe environments
    if (document.execCommand && code) {
      const textarea = document.createElement('textarea');
      textarea.value = code.trim();
      textarea.style.position = 'fixed'; 
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Could not copy text: ', err);
      }
      document.body.removeChild(textarea);
    }
  }, [code]);

  return (
    <div className="bg-gray-800 dark:bg-gray-950 rounded-xl relative overflow-hidden font-mono text-sm shadow-2xl">
      <div className="bg-gray-900 dark:bg-gray-900 px-4 py-2 flex justify-between items-center">
        <span className="text-xs text-indigo-400">JSX Code</span>
        <button
          onClick={copyToClipboard}
          className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-xs transition duration-150"
        >
          {copied ? 'Copied! ✅' : 'Copy Code'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-gray-200" style={{ maxHeight: '300px' }}>
        <code style={{ whiteSpace: 'pre-wrap' }}>{code.trim()}</code>
      </pre>
    </div>
  );
};

/**
 * ModalComponent - النافذة المنبثقة
 */
const ModalComponent = ({ isOpen, onClose, children, title = 'Component Preview' }) => {
  const stopPropagation = (e) => e.stopPropagation();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 p-4 flex items-center justify-center backdrop-blur-sm bg-black/30 dark:bg-black/50"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
            onClick={stopPropagation}
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
              <h4 className="text-2xl font-bold text-gray-800 dark:text-white">{title}</h4>
              <button onClick={onClose} className="text-gray-400 hover:text-gray-700 dark:text-gray-400 dark:hover:text-white transition duration-150 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
            {/* Modal Body */}
            <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 80px)' }}>
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/**
 * Navbar - الشريط العلوي
 */
const Navbar = ({ theme, toggleTheme }) => {
  const isDark = theme === 'dark';
  
  // Icon SVG for Sun (Light Mode)
  const sunIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );

  // Icon SVG for Moon (Dark Mode)
  const moonIcon = (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  );

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-sm dark:shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-extrabold text-indigo-600 tracking-tight">
            Reusable <span className="text-gray-900 dark:text-white">UI</span>
          </span>
        </div>
        {/* Dark/Light Mode Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-150 text-gray-700 dark:text-yellow-400" 
          aria-label="Toggle theme"
        >
          {isDark ? sunIcon : moonIcon}
        </button>
      </div>
    </header>
  );
};

// ==================================================================
// 🧩 REUSABLE COMPONENTS (المكونات القابلة لإعادة الاستخدام)
// تم تحديث الألوان لدعم Dark Mode
// ==================================================================

/**
 * ButtonComponent (الزر)
 */
const ButtonComponent = ({ children, onClick, variant = 'primary', size = 'md', disabled = false, icon, className = '', ...props }) => {
  const baseClasses = "flex items-center justify-center font-semibold rounded-lg transition duration-200 focus:outline-none focus:ring-4 focus:ring-opacity-50 shadow-sm";
  let variantClasses = "";
  let sizeClasses = "";

  switch (variant) {
    case 'primary':
      variantClasses = "bg-indigo-600 text-white hover:bg-indigo-700 ring-indigo-500/50 dark:bg-indigo-500 dark:hover:bg-indigo-600 dark:ring-indigo-400/50";
      break;
    case 'secondary':
      variantClasses = "bg-gray-200 text-gray-800 hover:bg-gray-300 ring-gray-400/50 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600 dark:ring-gray-500/50";
      break;
    case 'outline':
      variantClasses = "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 ring-indigo-200/50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700 dark:ring-indigo-700/50";
      break;
    case 'ghost':
      variantClasses = "bg-transparent text-indigo-600 hover:bg-indigo-50 ring-indigo-100/50 shadow-none dark:text-indigo-400 dark:hover:bg-gray-800 dark:ring-indigo-900/50";
      break;
    default:
      variantClasses = "bg-indigo-600 text-white hover:bg-indigo-700 ring-indigo-500/50 dark:bg-indigo-500 dark:hover:bg-indigo-600 dark:ring-indigo-400/50";
  }

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`${baseClasses} ${variantClasses} ${sizeClasses} ${className} ${disabled ? 'opacity-50 cursor-not-allowed shadow-none' : ''}`}
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="mr-2 text-xl">{icon}</span>}
      {children}
    </motion.button>
  );
};

/**
 * InputFieldComponent (حقل الإدخال)
 */
const InputFieldComponent = ({ label, type = 'text', value, onChange, placeholder, required = false, disabled = false, error, success, className = '', ...props }) => {
  let stateClasses = "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500 dark:border-gray-600 dark:focus:ring-indigo-400 dark:focus:border-indigo-400";
  let stateMessage = null;

  if (error) {
    stateClasses = "border-red-500 focus:ring-red-500 focus:border-red-500 dark:border-red-400 dark:focus:ring-red-400 dark:focus:border-red-400";
    stateMessage = <p className="mt-1 text-sm text-red-600 dark:text-red-400 flex items-center">{'❌'} {error}</p>;
  } else if (success) {
    stateClasses = "border-green-500 focus:ring-green-500 focus:border-green-500 dark:border-green-400 dark:focus:ring-green-400 dark:focus:border-green-400";
    stateMessage = <p className="mt-1 text-sm text-green-600 dark:text-green-400 flex items-center">{'✅'} {success}</p>;
  }

  return (
    <div className={`w-full ${className}`}>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        className={`w-full px-4 py-2.5 border rounded-xl shadow-sm placeholder-gray-400 transition duration-150 focus:ring-2 ${stateClasses} ${disabled ? 'bg-gray-50 dark:bg-gray-700 dark:text-gray-500 cursor-not-allowed' : 'bg-white dark:bg-gray-800 dark:text-white'}`}
        {...props}
      />
      {stateMessage}
    </div>
  );
};

/**
 * CardComponent (البطاقة)
 */
const CardComponent = ({ children, title, image, price, className = '', ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: "0 10px 15px rgba(99, 102, 241, 0.2)" }} 
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-all duration-300 ${className}`}
      {...props}
    >
      {/* Image Placeholder */}
      <div className="h-40 bg-gray-100 dark:bg-gray-700 flex items-center justify-center border-b border-gray-200 dark:border-gray-700">
        {image || <span className="text-7xl">🖼️</span>}
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{title || 'Elegant Card'}</h3>
        {price && <p className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400 mb-4">{price}</p>}
        {children || <p className="text-gray-500 dark:text-gray-400 text-sm">This content is passed via the 'children' prop.</p>}
      </div>
    </motion.div>
  );
};

/**
 * AlertComponent (التنبيه / الإشعار)
 */
const AlertComponent = ({ message, type = 'info', className = '', ...props }) => {
  let classes = "";
  let icon = "";

  switch (type) {
    case 'success':
      classes = "bg-green-50 border-green-500 text-green-800 dark:bg-green-900/30 dark:border-green-400 dark:text-green-300";
      icon = "✅";
      break;
    case 'error':
      classes = "bg-red-50 border-red-500 text-red-800 dark:bg-red-900/30 dark:border-red-400 dark:text-red-300";
      icon = "❌";
      break;
    case 'info':
    default:
      classes = "bg-indigo-50 border-indigo-500 text-indigo-800 dark:bg-indigo-900/30 dark:border-indigo-400 dark:text-indigo-300";
      icon = "💡";
      break;
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`border-l-4 p-4 rounded-xl flex items-start shadow-md ${classes} ${className}`}
      role="alert"
      {...props}
    >
      <span className="text-xl mr-3 mt-0.5 flex-shrink-0">{icon}</span>
      <p className="font-medium text-sm">{message}</p>
    </motion.div>
  );
};

// ==================================================================
// 📊 SHOWCASE DATA & INTERFACE
// ==================================================================

const componentData = [
  {
    id: 'button',
    title: 'Button',
    tagline: 'Interactive element for actions.',
    demo: (
      <div className="flex flex-wrap gap-3">
        <ButtonComponent variant="primary" size="lg">Primary XL</ButtonComponent>
        <ButtonComponent variant="outline" size="sm">Outline SM</ButtonComponent>
        <ButtonComponent variant="primary" icon="⭐" size="md">With Icon</ButtonComponent>
        <ButtonComponent disabled>Disabled</ButtonComponent>
      </div>
    ),
    code: `
<ButtonComponent variant="primary" size="lg">Primary XL</ButtonComponent>
<ButtonComponent variant="outline" size="sm">Outline SM</ButtonComponent>
<ButtonComponent variant="primary" icon="⭐">With Icon</ButtonComponent>
<ButtonComponent disabled>Disabled</ButtonComponent>
    `,
  },
  {
    id: 'input',
    title: 'Input Field',
    tagline: 'Controlled form element with state.',
    demo: (
      <div className="flex flex-col gap-4 max-w-md">
        <InputFieldComponent label="Username" placeholder="Enter your name" required />
        <InputFieldComponent label="Email" type="email" placeholder="example@domain.com" error="Invalid email format." />
        <InputFieldComponent label="Password" type="password" success="Password strength is good." />
      </div>
    ),
    code: `
<InputFieldComponent label="Username" required />
<InputFieldComponent label="Email" error="Invalid email format." />
<InputFieldComponent label="Password" success="Password strength is good." />
    `,
  },
  {
    id: 'card',
    title: 'Card',
    tagline: 'Elegant container for related content.',
    demo: (
      <div className="flex justify-center">
        <CardComponent title="Minimalist Desk" price="$499.00" className="w-80 shadow-md hover:shadow-xl">
          <p className="text-gray-500 text-sm">A contemporary desk designed for maximum productivity and style.</p>
        </CardComponent>
      </div>
    ),
    code: `
<CardComponent title="Minimalist Desk" price="$499.00">
  <p className="text-gray-500 text-sm">Content description here...</p>
</CardComponent>
    `,
  },
  {
    id: 'alert',
    title: 'Alert / Toast',
    tagline: 'System feedback messages for users.',
    demo: (
      <div className="flex flex-col gap-3 max-w-lg">
        <AlertComponent type="success" message="Your data has been synchronized successfully." />
        <AlertComponent type="error" message="Failed to connect to the authentication server." />
      </div>
    ),
    code: `
<AlertComponent type="success" message="Your data has been synchronized successfully." />
<AlertComponent type="error" message="Failed to connect to the authentication server." />
    `,
  },
  {
    id: 'modal',
    title: 'Modal',
    tagline: 'Centered popup overlay with blur backdrop.',
    demo: (
        <AlertComponent type="info" message="This component is currently active (inside this Modal)." className="shadow-none" />
    ),
    code: `
const [isOpen, setIsOpen] = useState(false);

<ButtonComponent onClick={() => setIsOpen(true)}>
  Open Demo Modal
</ButtonComponent>

<ModalComponent 
  isOpen={isOpen} 
  onClose={() => setIsOpen(false)} 
  title="New Feature Announcement"
>
  <p>Here is your nested content (children prop).</p>
</ModalComponent>
    `,
  },
];

/**
 * ComponentShowcaseCard - البطاقة التفاعلية في الشبكة
 */
const ComponentShowcaseCard = ({ component, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -3, boxShadow: "0 10px 20px rgba(99, 102, 241, 0.2)" }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 cursor-pointer overflow-hidden p-6 hover:border-indigo-300 dark:hover:border-indigo-500"
      onClick={() => onClick(component)}
    >
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{component.title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">{component.tagline}</p>
      
      <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg min-h-[100px] flex items-center justify-center border border-gray-200 dark:border-gray-700">
        {/* Simple visual preview - uses locally defined components */}
        {component.id === 'button' && <ButtonComponent variant="primary" size="sm">Action</ButtonComponent>}
        {component.id === 'input' && <InputFieldComponent placeholder="Type here..." className="max-w-[200px]" />}
        {component.id === 'card' && <div className="text-indigo-500 font-semibold text-center">Card Structure</div>}
        {component.id === 'alert' && <AlertComponent type="success" message="Message" className="shadow-none p-2" />}
        {component.id === 'modal' && <div className="text-indigo-500 font-semibold">Animated Popup</div>}
      </div>
      
      <div className="mt-6 text-indigo-600 dark:text-indigo-400 font-medium flex items-center justify-between">
        View Demo & Code 
        <span className="text-lg">→</span>
      </div>
    </motion.div>
  );
};


// ==================================================================
// 🚀 MAIN APPLICATION ENTRY POINT (App Component)
// ==================================================================

const App = () => {
  // 1. Theme State Initialization
  const [theme, setTheme] = useState(() => {
    // Check localStorage for preferred theme or default to 'light'
    return localStorage.getItem('theme') || 'light';
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState(null);

  // 2. Theme Toggle Function
  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  }, []);

  // 3. Effect to Apply 'dark' class to the root element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);


  const openDemoModal = useCallback((component) => {
    setSelectedComponent(component);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedComponent(null), 300); // Wait for exit animation
  }, []);

  const demoTitle = selectedComponent ? selectedComponent.title : 'Component Preview';

  return (
    // العنصر الجذر الآن يستخدم فئة 'dark' لتفعيل وضع الليل في Tailwind
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans transition-colors duration-300">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl sm:text-6xl font-extrabold text-gray-900 dark:text-white mb-3"
          >
            Design System <span className="text-indigo-600">Showcase</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-500 dark:text-gray-400 max-w-3xl mx-auto"
          >
            A collection of elegant, production-ready React components built with the flexibility of Tailwind CSS and the power of Framer Motion.
          </motion.p>
        </div>
        
        {/* Component Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {componentData.map((item) => (
            <ComponentShowcaseCard
              key={item.id}
              component={item}
              onClick={openDemoModal}
            />
          ))}
        </div>
      </main>

      {/* Component Demo Modal */}
      {selectedComponent && (
        <ModalComponent isOpen={isModalOpen} onClose={closeModal} title={`${demoTitle} Component`}>
          <div className="space-y-8">
            <div className="p-6 border border-indigo-200 dark:border-indigo-600 rounded-xl bg-indigo-50 dark:bg-indigo-900/50 shadow-inner">
              <h5 className="text-lg font-bold text-indigo-800 dark:text-indigo-300 mb-4">Live Preview</h5>
              <div className="bg-white dark:bg-gray-700 p-6 rounded-lg border border-gray-100 dark:border-gray-600 shadow-md min-h-[150px] flex flex-col justify-center items-center">
                {selectedComponent.demo}
              </div>
            </div>

            <div>
              <h5 className="text-lg font-bold text-gray-700 dark:text-gray-300 mb-3">React + Tailwind Code Snippet</h5>
              <CodeBlock code={selectedComponent.code} />
            </div>
          </div>
        </ModalComponent>
      )}
    </div>
  );
};

export default App;
