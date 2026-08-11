import React, { useLayoutEffect } from 'react';

const Credits = () => {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto min-h-[70vh]">
      <div className="glass-panel p-8 md:p-12">
        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Open Source Licenses</h1>
        <p className="text-gray-400 text-sm mb-8 border-b border-white/10 pb-4">
          Attribution notices for open-source packages and icon sets used across this website.
        </p>

        <div className="space-y-6 text-gray-300 text-sm">
          {/* Feather Icons */}
          <div className="bg-black/30 p-6 rounded-xl border border-white/5 space-y-3">
            <h2 className="text-lg font-semibold text-neon-blue">Feather Icons</h2>
            <p className="text-gray-400">
              Copyright (c) 2013-2017 Cole Bemis Licensed under the MIT License:{' '}
              <a 
                href="https://opensource.org/licenses/MIT" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-neon-blue hover:underline transition-colors"
              >
                https://opensource.org/licenses/MIT
              </a>
            </p>
            <details className="mt-2 text-xs text-gray-500 cursor-pointer group">
              <summary className="font-medium text-gray-400 hover:text-neon-blue transition-colors focus:outline-none select-none">
                View License
              </summary>
              <div className="mt-3 p-4 bg-black/40 rounded-lg border border-white/5 space-y-2 text-gray-400 font-mono text-[11px] leading-relaxed cursor-text">
                <p>Copyright (c) 2013-2017 Cole Bemis</p>
                <p>
                  Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
                </p>
                <p>
                  The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
                </p>
                <p>
                  THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
                </p>
              </div>
            </details>
          </div>

          {/* React Icons */}
          <div className="bg-black/30 p-6 rounded-xl border border-white/5 space-y-3">
            <h2 className="text-lg font-semibold text-neon-blue">React Icons</h2>
            <p className="text-gray-400">
              Copyright (c) 2018 React Icons Licensed under the MIT License:{' '}
              <a 
                href="https://opensource.org/licenses/MIT" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-neon-blue hover:underline transition-colors"
              >
                https://opensource.org/licenses/MIT
              </a>
            </p>
            <details className="mt-2 text-xs text-gray-500 cursor-pointer group">
              <summary className="font-medium text-gray-400 hover:text-neon-blue transition-colors focus:outline-none select-none">
                View License
              </summary>
              <div className="mt-3 p-4 bg-black/40 rounded-lg border border-white/5 space-y-2 text-gray-400 font-mono text-[11px] leading-relaxed cursor-text">
                <p>Copyright (c) 2018 React Icons</p>
                <p>
                  Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the “Software”), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
                </p>
                <p>
                  The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
                </p>
                <p>
                  THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
                </p>
              </div>
            </details>
          </div>

          {/* Trademarks & Non-Affiliation */}
          <div className="pt-8 border-t border-white/10 mt-10 space-y-2">
            <h2 className="text-lg font-semibold text-white">Trademarks & Non-Affiliation</h2>
            <p className="text-xs text-gray-500 leading-relaxed max-w-3xl">
              All product names, logos, brands, and other trademarks or images featured or referred to within this website are the property of their respective trademark holders. These trademark holders are not affiliated with this website, nor do they sponsor or endorse this website or its content.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Credits;
