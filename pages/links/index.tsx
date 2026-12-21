import { Box, Typography } from '@mui/material';
import Head from 'next/head';
import Image from 'next/image';
import LinkButton from '../../src/components/LinkButton';

// Tiny blurred copy of the background, inlined so it shows on first paint
// while the full image loads.
const BG_PLACEHOLDER =
  'data:image/webp;base64,UklGRgwCAABXRUJQVlA4IAACAABwCgCdASowAB4APtFKoE2oI6MiOrzIAQAaCWIArCEiCgUAB6oEoB9W94NUG03NTloaYBoIgsm+SmT5OB+BQUbMeoJLDfrNbUhOEBgXgHMwHFF2ozrjVuAMJ/P6AAD+tHNmOreRy+zQYgs04HoskO993CjhvUM+0Mvvh8MZ1mWuPWidE98VPWVCeII1czU80DNmaQk7+rrm9i6LeF1FqCyFUS1kdW8K8lui5VaAFFfz2T5FSO6z5Nc1052ddgEhKOGLp/nhlA1fPZXELHdsdElDp3mkMSf9L32l475Hjnw/mGbQtaRFOtOG0S3+/zj5ZMgignS9oFay0MGWMGzYOLSB7vE8c6FKkpA772DQdRTRJwfgCauiZyuReurQmHxY3buPuUTeW6DMKb5dAYpCQ2ZjP7/kxwihGAF1j0IKR+J2J4c55pK4ycTvKktS94wYN8190xAzfMwndVZvPf/DwYn3HmGGQNt7l4C2qJIG/4xbzGUUQ7jTsYAAD283r0xk0HODn2jasH02XtWfxyfeqxjQlqi70hGRF3r5T15p+vc+vxfCpWB9w2f5UykTqKzqKyfWP5gBypRmYrpyzzYn63TQSW5t7DB/pharYNnLONO8qpFctWXetR4LIiHA0HfcHQ7eoGrxPlmH7YljrYbBbaVt8vU8TSI3Z8uLplxhFQAAAA==';

const index = () => {
  return (
    <>
      <Head>
        <link
          rel='preload'
          as='image'
          href='/links-bg-mobile.webp'
          media='(max-width: 599.95px)'
        />
        <link
          rel='preload'
          as='image'
          href='/links-bg.webp'
          media='(min-width: 600px)'
        />
        <link rel='preload' as='image' href='/button-bg.webp' />
      </Head>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          textAlign: 'center',
          minHeight: '100vh',
          width: '100vw',
          pt: 8,
          // links-bg-mobile.webp is the centre of links-bg.webp at the same scale.
          backgroundImage: {
            xs: `url('/links-bg-mobile.webp'), url('${BG_PLACEHOLDER}')`,
            sm: `url('/links-bg.webp'), url('${BG_PLACEHOLDER}')`,
          },
          backgroundSize: 'auto, 3872px 2420px',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
        }}
      >
        <Box
          sx={{
            textAlign: 'center',
            px: 1,
            color: 'white',
            display: { xs: 'block', sm: 'flex' },
            flexDirection: { sm: 'column' },
            alignItems: { sm: 'center' },
            marginX: '12px',
          }}
        >
          <Box
            sx={{
              backgroundColor: 'rgba(0,0,0,0.6)',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              py: 3,
              px: 4,
              borderRadius: '13px',
              minWidth: { sm: '450px' },
            }}
          >
            <Image
              src={'/profile_pic.jpg'}
              alt={'profile-picture'}
              width={120}
              height={120}
              loading='eager'
              style={{ borderRadius: '50%', border: '1px solid white' }}
            />
            <Typography sx={{ py: 2, fontWeight: 'bold' }}>
              @kristensvintagehome
            </Typography>
            <LinkButton
              text='Amazon Storefront'
              url='https://www.amazon.com/shop/kristenkimsey'
            />
            <LinkButton
              text='Shop my home-LTK'
              url='https://www.shopltk.com/explore/Kristen%E2%80%99svintagehome'
            />
            <LinkButton
              text='TikTok'
              url='https://www.tiktok.com/@kristensvintagehome'
            />
            <LinkButton
              text='Request Ad Code'
              url='/request-ad-code'
              openInNewTab={false}
            />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default index;
