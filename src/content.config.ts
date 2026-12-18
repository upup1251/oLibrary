import { basename, dirname, extname } from 'node:path';
import { defineCollection } from 'astro:content';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

const markdownLoader = docsLoader();

export const collections = {
  docs: defineCollection({
    schema: docsSchema(),
    loader: {
      ...markdownLoader,
      load(context) {
        return markdownLoader.load({
          ...context,
          parseData(entry) {
            const { id, data, filePath } = entry;
            if (typeof data.title === 'string' && data.title.trim()) {
              return context.parseData(entry);
            }

            const filename = filePath ? basename(filePath, extname(filePath)) : id;
            const title = filePath && filename.toLowerCase() === 'index'
              ? basename(dirname(filePath))
              : filename;

            return context.parseData({ ...entry, data: { ...data, title } });
          },
        });
      },
    },
  }),
};
