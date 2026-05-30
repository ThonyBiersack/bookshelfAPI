import * as z from "zod";

export const booksValidation = z.object({
    title: z.string().nonempty({ message: 'title tidak boleh kosong' }),
    author: z.string().nonempty({ message: 'author tidak boleh kosong' }),
    year: z.coerce.number(),
    summary: z.string(),
    publisher: z.string(),
    pageCount: z.coerce.number().int().positive(),
    readPage: z.coerce.number().int().min(0),
}).transform((data) => ({
    ...data,
    finished: data.readPage === data.pageCount, 
}));

export const registerValidation = z.object({
    email: z.string().email({ message: 'Email tidak valid' }),
    username: z.string().nonempty({ message: 'Username tidak boleh kosong' }),
    password: z.string().min(6, { message: 'Password harus memiliki minimal 6 karakter' }),
})

export const loginValidation = z.object({
    username: z.string().nonempty({ message: 'Username tidak boleh kosong' }),
    password: z.string().min(6, { message: 'Password tidak valid' }),
})