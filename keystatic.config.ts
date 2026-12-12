import { config, fields, collection } from '@keystatic/core';

const githubRepo = import.meta.env.PUBLIC_KEYSTATIC_GITHUB_REPO as
  | `${string}/${string}`
  | undefined;

export default config({
  storage:
    !import.meta.env.DEV && githubRepo
      ? {
          kind: 'github',
          repo: githubRepo,
        }
      : {
          kind: 'local',
        },
  ui: {
    brand: {
      name: 'famemust CMS',
    },
  },
  collections: {
    review: collection({
      label: 'Famemust Review',
      slugField: 'title',
      path: 'src/content/review/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Product / Review Title' } }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Desk Setup & Gear', value: 'gear' },
            { label: 'Audio & Headphones', value: 'audio' },
            { label: 'Apps & Software', value: 'software' },
            { label: 'Smart Home & Tech', value: 'tech' },
          ],
          defaultValue: 'gear',
        }),
        coverImage: fields.image({
          label: 'Cover Image',
          description: 'อัปโหลดรูปภาพหน้าปก (ระบบจะ Optimize, Resize และแปลงเป็น WebP/AVIF ให้อัตโนมัติ)',
          directory: 'src/assets/images/uploads',
          publicPath: '../../assets/images/uploads/',
        }),
        coverImageAlt: fields.text({
          label: 'Cover Image Description (Alt Text)',
          description: 'คำอธิบายรูปภาพสำหรับ SEO / AEO และผู้พิการทางสายตา',
        }),
        summary: fields.text({
          label: 'Summary',
          multiline: true,
        }),
        rating: fields.number({
          label: 'Rating (0 - 10)',
          defaultValue: 9.0,
          validation: { min: 0, max: 10 },
        }),
        affiliateUrl: fields.url({
          label: 'Affiliate URL',
        }),
        affiliateLabel: fields.text({
          label: 'Affiliate Button Label',
          defaultValue: 'เช็คราคาล่าสุด',
        }),
        pros: fields.array(fields.text({ label: 'Pro' }), {
          label: 'Pros (ข้อดี)',
          itemLabel: (props) => props.value || 'ข้อดี',
        }),
        cons: fields.array(fields.text({ label: 'Con' }), {
          label: 'Cons (ข้อเสีย)',
          itemLabel: (props) => props.value || 'ข้อเสีย',
        }),
        specs: fields.array(
          fields.object({
            label: fields.text({ label: 'Spec Name' }),
            value: fields.text({ label: 'Spec Value' }),
          }),
          {
            label: 'Specifications (สเปกสินค้า)',
            itemLabel: (props) =>
              props.fields.label.value
                ? `${props.fields.label.value}: ${props.fields.value.value}`
                : 'สเปก',
          }
        ),
        publishedAt: fields.date({
          label: 'Published Date',
        }),
        faqs: fields.array(
          fields.object({
            q: fields.text({ label: 'Question' }),
            a: fields.text({ label: 'Answer', multiline: true }),
          }),
          {
            label: 'FAQ (คำถามที่พบบ่อย - AEO)',
            itemLabel: (props) => props.fields.q.value || 'คำถาม',
          }
        ),
        content: fields.markdoc({
          label: 'Content',
          options: {
            image: {
              directory: 'public/images/uploads',
              publicPath: '/images/uploads/',
            },
          },
        }),
      },
    }),

    healthy: collection({
      label: 'Famemust Lifestyle',
      slugField: 'title',
      path: 'src/content/healthy/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Article Title' } }),
        coverImage: fields.image({
          label: 'Cover Image',
          description: 'อัปโหลดรูปภาพหน้าปก (ระบบจะ Optimize, Resize และแปลงเป็น WebP/AVIF ให้อัตโนมัติ)',
          directory: 'src/assets/images/uploads',
          publicPath: '../../assets/images/uploads/',
        }),
        coverImageAlt: fields.text({
          label: 'Cover Image Description (Alt Text)',
          description: 'คำอธิบายรูปภาพสำหรับ SEO / AEO และผู้พิการทางสายตา',
        }),
        summary: fields.text({
          label: 'Summary',
          multiline: true,
        }),
        publishedAt: fields.date({
          label: 'Published Date',
        }),
        faqs: fields.array(
          fields.object({
            q: fields.text({ label: 'Question' }),
            a: fields.text({ label: 'Answer', multiline: true }),
          }),
          {
            label: 'FAQ (คำถามที่พบบ่อย - AEO)',
            itemLabel: (props) => props.fields.q.value || 'คำถาม',
          }
        ),
        tag: fields.text({
          label: 'Topic Tag',
          defaultValue: 'Longevity',
        }),
        content: fields.markdoc({
          label: 'Content',
          options: {
            image: {
              directory: 'public/images/uploads',
              publicPath: '/images/uploads/',
            },
          },
        }),
      },
    }),

    work: collection({
      label: 'Famemust Work',
      slugField: 'title',
      path: 'src/content/work/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Project Title' } }),
        coverImage: fields.image({
          label: 'Cover Image',
          description: 'อัปโหลดรูปภาพหน้าปก (ระบบจะ Optimize, Resize และแปลงเป็น WebP/AVIF ให้อัตโนมัติ)',
          directory: 'src/assets/images/uploads',
          publicPath: '../../assets/images/uploads/',
        }),
        coverImageAlt: fields.text({
          label: 'Cover Image Description (Alt Text)',
          description: 'คำอธิบายรูปภาพสำหรับ SEO / AEO และผู้พิการทางสายตา',
        }),
        client: fields.text({
          label: 'Client',
        }),
        role: fields.text({
          label: 'Role',
        }),
        liveUrl: fields.url({
          label: 'Live URL',
        }),
        year: fields.text({
          label: 'Year',
          defaultValue: '2026',
        }),
        content: fields.markdoc({
          label: 'Content',
          options: {
            image: {
              directory: 'public/images/uploads',
              publicPath: '/images/uploads/',
            },
          },
        }),
      },
    }),

    lp: collection({
      label: 'Free Tools & LP',
      slugField: 'title',
      path: 'src/content/lp/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Page Title' } }),
        headline: fields.text({
          label: 'Headline',
        }),
        ctaText: fields.text({
          label: 'CTA Text',
        }),
        ctaUrl: fields.text({
          label: 'CTA URL',
        }),
        content: fields.markdoc({
          label: 'Content',
          options: {
            image: {
              directory: 'public/images/uploads',
              publicPath: '/images/uploads/',
            },
          },
        }),
      },
    }),
  },
});
