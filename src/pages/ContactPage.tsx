import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Mail, MessageCircle, Globe, Instagram, Facebook, Twitter } from 'lucide-react';
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(20, "Message must be at least 20 characters"),
});
const FAQS = [
  { q: "How do you verify your recipes?", a: "We work with a network of local chefs and food historians who review and test every recipe to ensure authentic techniques and ingredients." },
  { q: "Can I submit my own family recipe?", a: "Absolutely! We love hearing personal stories. Use the 'Submit' link in our footer to share your heritage with us." },
  { q: "Are all ingredients available globally?", a: "We try to provide substitutions for rare ingredients while maintaining the essence of the dish." },
];
export function ContactPage() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });
  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast.success("Message sent! Our culinary scouts will reach out soon.");
    form.reset();
  }
  return (
    <AppLayout container>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div className="space-y-12">
          <div className="space-y-6">
            <h1 className="text-6xl font-display font-bold">Get in Touch</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Have a question about a recipe? Want to collaborate on a travel guide? We'd love to hear from you.
            </p>
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField control={form.control} name="name" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl><Input placeholder="John Doe" className="h-12" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="email" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl><Input placeholder="john@example.com" className="h-12" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="subject" render={({ field }) => (
                <FormItem>
                  <FormLabel>Subject</FormLabel>
                  <FormControl><Input placeholder="Recipe Inquiry" className="h-12" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="message" render={({ field }) => (
                <FormItem>
                  <FormLabel>Message</FormLabel>
                  <FormControl><Textarea placeholder="Tell us more..." className="min-h-[150px]" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button type="submit" size="lg" className="w-full h-14 text-lg font-bold rounded-2xl">
                Send Message
              </Button>
            </form>
          </Form>
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <Button key={i} variant="outline" size="icon" className="h-12 w-12 rounded-full border-2">
                <Icon className="h-5 w-5" />
              </Button>
            ))}
          </div>
        </div>
        <div className="space-y-12">
          <div className="bg-muted/30 p-12 rounded-[3rem] space-y-8">
            <h2 className="text-3xl font-display font-bold">Common Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq, i) => (
                <AccordionItem key={i} value={`item-${i}`} className="border-border/50">
                  <AccordionTrigger className="text-lg font-display text-left hover:text-primary transition-colors">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="bg-primary/5 border border-primary/20 p-12 rounded-[3rem] space-y-6">
            <h3 className="text-2xl font-display font-bold">Office Locations</h3>
            <div className="space-y-4 text-muted-foreground">
              <div className="flex items-start gap-4">
                <Globe className="h-6 w-6 text-primary mt-1" />
                <div>
                  <div className="font-bold text-foreground">Global HQ</div>
                  <p>123 Culinary Way, Rome, IT 00100</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MessageCircle className="h-6 w-6 text-primary mt-1" />
                <div>
                  <div className="font-bold text-foreground">Media Inquiries</div>
                  <p>press@worldfoodexplorer.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}