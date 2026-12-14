import Document, { Html, Head, Main, NextScript } from 'next/document'

class MyDocument extends Document {
    static async getInitialProps(ctx) {
        const initialProps = await Document.getInitialProps(ctx)
        return { ...initialProps }
    }

    render() {
        return (
            <Html lang="en" data-theme="dark">
                <Head>
                    <script
                        dangerouslySetInnerHTML={{
                            __html: `(function(){try{var s=localStorage.getItem('benchmark-theme');var m=s||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');document.documentElement.dataset.theme=m;var t=document.querySelector('meta[name="theme-color"]');if(t)t.setAttribute('content',m==='light'?'#f1f1ee':'#080809');}catch(e){}})();`,
                        }}
                    />
                </Head>
                <body>
                    <Main />
                    <NextScript />
                </body>
            </Html>
        )
    }
}

export default MyDocument