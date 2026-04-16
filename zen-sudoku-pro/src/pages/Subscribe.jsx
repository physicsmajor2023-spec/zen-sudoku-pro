import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Link, useNavigate } from 'react-router-dom';
import {
  Check, Crown, ArrowLeft, Shield, Sparkles,
  Users, RefreshCw, CreditCard, Lock, Star
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { motion, AnimatePresence } from 'framer-motion';
import ConfettiCelebration from '@/components/ConfettiCelebration';

export default function Subscribe() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [plan, setPlan] = useState('yearly');
  const [step, setStep] = useState('plans'); // 'plans' | 'payment' | 'success'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showConfetti, setShowConfetti] = useState(false);
  const [form, setForm] = useState({ card: '', expiry: '', cvv: '', name: '' });

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const isSubscriber = user?.subscription_status === 'active';

  const plans = {
    monthly: { label: 'Monthly', price: '$6.99', period: '/month', trial: '7-day free trial', save: null },
    yearly: { label: 'Yearly', price: '$39.99', period: '/year', trial: '7-day free trial', save: 'Save 52%' },
  };

  const benefits = [
    { icon: '🧩', text: 'All 100 rooms & 10,000 levels' },
    { icon: '🚫', text: 'No ads, ever' },
    { icon: '☁️', text: 'Cloud save & sync across devices' },
    { icon: '🎨', text: 'Unlock kid-friendly themes' },
    { icon: '👨‍👩‍👧‍👦', text: 'Play on web & app – one subscription' },
    { icon: '↩️', text: 'Cancel anytime' },
  ];

  const formatCard = (val) => val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  const formatExpiry = (val) => {
    const clean = val.replace(/\D/g, '').slice(0, 4);
    return clean.length > 2 ? clean.slice(0, 2) + '/' + clean.slice(2) : clean;
  };

  const handlePay = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.card || !form.expiry || !form.cvv || !form.name) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    // Simulate payment processing
    await new Promise((r) => setTimeout(r, 1800));
    // In real integration: call Stripe backend function here
    // For now simulate success
    setLoading(false);
    setStep('success');
    setShowConfetti(true);
    // Update user subscription status
    if (user) {
      await base44.auth.updateMe({ subscription_status: 'active' }).catch(() => {});
    }
  };

  if (isSubscriber && step !== 'success') {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4">👑</div>
        <h1 className="text-3xl font-black mb-2">You're already Pro!</h1>
        <p className="text-muted-foreground mb-8">Enjoy unlimited access to all 10,000 levels.</p>
        <Link to="/"><Button size="lg" className="gap-2">Go Play <Sparkles className="w-4 h-4" /></Button></Link>
      </div>
    );
  }

  if (step === 'success') {
    return (
      <>
        {showConfetti && <ConfettiCelebration onDone={() => setShowConfetti(false)} />}
        <div className="max-w-lg mx-auto px-4 py-16 text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 300 }}>
            <div className="text-7xl mb-4">🎉</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <h1 className="text-3xl sm:text-4xl font-black mb-2">Welcome to the Family!</h1>
            <p className="text-muted-foreground text-lg mb-2">All 100 rooms are now unlocked.</p>
            <p className="text-muted-foreground text-sm mb-8">Get ready for 10,000 puzzles of fun! 🧩</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" onClick={() => navigate('/')} className="gap-2 bg-gradient-to-r from-primary to-accent text-white shadow-lg text-lg px-8">
                Start Playing! <Sparkles className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-12">
      <Link to="/">
        <Button variant="ghost" size="sm" className="gap-1.5 text-muted-foreground -ml-2 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </Button>
      </Link>

      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 shadow-xl shadow-orange-400/30 mb-5 text-4xl"
        >
          👨‍👩‍👧‍👦
        </motion.div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
          Unlimited Sudoku Fun<br />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            for the Whole Family
          </span>
        </h1>
        <p className="text-muted-foreground mt-2">No ads · All rooms · Sync across devices</p>

        {/* Trial badge */}
        <div className="inline-flex items-center gap-2 mt-4 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-600 text-sm font-semibold border border-emerald-500/20">
          <Star className="w-3.5 h-3.5 fill-current" />
          7-day free trial — no charge today
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 'plans' && (
          <motion.div key="plans" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {/* Plan Selector */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {Object.entries(plans).map(([key, p]) => (
                <button
                  key={key}
                  onClick={() => setPlan(key)}
                  className={`relative rounded-2xl border-2 p-4 text-left transition-all duration-200 ${
                    plan === key
                      ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10'
                      : 'border-border/50 bg-card hover:border-primary/30'
                  }`}
                >
                  {p.save && (
                    <div className="absolute -top-2.5 right-3 px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-bold uppercase">
                      {p.save}
                    </div>
                  )}
                  <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${plan === key ? 'text-primary' : 'text-muted-foreground'}`}>
                    {p.label}
                  </div>
                  <div className="text-2xl font-black">{p.price}</div>
                  <div className="text-xs text-muted-foreground">{p.period}</div>
                  <div className="text-xs text-emerald-600 font-medium mt-1">{p.trial}</div>
                  {plan === key && (
                    <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Benefits */}
            <Card className="border-border/50 mb-6">
              <CardContent className="p-5">
                <h3 className="font-bold text-sm mb-4 text-muted-foreground uppercase tracking-wider">What you get</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {benefits.map((b) => (
                    <div key={b.text} className="flex items-center gap-3 text-sm">
                      <span className="text-xl">{b.icon}</span>
                      <span>{b.text}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <Button
              size="lg"
              className="w-full h-14 text-lg font-bold gap-2 bg-gradient-to-r from-primary to-accent text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
              onClick={() => setStep('payment')}
            >
              <Crown className="w-5 h-5" />
              Start Free Trial — {plans[plan].price}{plans[plan].period}
            </Button>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-4 mt-5 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> Secure payment</span>
              <span className="flex items-center gap-1"><RefreshCw className="w-3 h-3" /> Cancel anytime</span>
              <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> 30-day money-back</span>
              <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Family-friendly</span>
            </div>

            <p className="text-center text-xs text-muted-foreground mt-4">
              Designed for kids, adults, and seniors 👴👧🧑
            </p>
          </motion.div>
        )}

        {step === 'payment' && (
          <motion.div key="payment" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
            {/* Selected plan summary */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-primary/5 border border-primary/20 mb-6">
              <div>
                <div className="font-bold">{plans[plan].label} Plan</div>
                <div className="text-sm text-muted-foreground">7-day free trial, then {plans[plan].price}{plans[plan].period}</div>
              </div>
              <button onClick={() => setStep('plans')} className="text-xs text-primary font-medium hover:underline">
                Change
              </button>
            </div>

            <Card className="border-border/50 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-5">
                  <CreditCard className="w-5 h-5 text-primary" />
                  <h2 className="font-bold text-lg">Payment Details</h2>
                </div>

                <form onSubmit={handlePay} className="space-y-4">
                  {/* Card Number */}
                  <div>
                    <label className="text-sm font-medium block mb-1.5">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={form.card}
                      onChange={(e) => setForm({ ...form, card: formatCard(e.target.value) })}
                      className="w-full h-12 px-4 rounded-xl border border-border/70 bg-background text-base focus:outline-none focus:ring-2 focus:ring-primary/40 font-mono"
                    />
                  </div>

                  {/* Expiry + CVV */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium block mb-1.5">Expiry Date</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={form.expiry}
                        onChange={(e) => setForm({ ...form, expiry: formatExpiry(e.target.value) })}
                        className="w-full h-12 px-4 rounded-xl border border-border/70 bg-background text-base focus:outline-none focus:ring-2 focus:ring-primary/40 font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium block mb-1.5">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={form.cvv}
                        onChange={(e) => setForm({ ...form, cvv: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                        className="w-full h-12 px-4 rounded-xl border border-border/70 bg-background text-base focus:outline-none focus:ring-2 focus:ring-primary/40 font-mono"
                      />
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="text-sm font-medium block mb-1.5">Name on Card</label>
                    <input
                      type="text"
                      placeholder="Jane Smith"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full h-12 px-4 rounded-xl border border-border/70 bg-background text-base focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-sm font-medium">
                      😕 {error}
                    </div>
                  )}

                  {/* Pay Button */}
                  <Button
                    type="submit"
                    size="lg"
                    disabled={loading}
                    className="w-full h-14 text-lg font-bold gap-2 bg-gradient-to-r from-primary to-accent text-white shadow-lg mt-2"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      <>
                        <Lock className="w-5 h-5" />
                        Start Free Trial
                      </>
                    )}
                  </Button>

                  {/* Security note */}
                  <p className="text-center text-xs text-muted-foreground flex items-center justify-center gap-1.5 pt-1">
                    <Lock className="w-3 h-3" />
                    Secure payment · Powered by Stripe · Cancel anytime
                  </p>
                </form>
              </CardContent>
            </Card>

            {/* Restore purchases */}
            <button className="w-full text-center text-sm text-muted-foreground hover:text-primary transition-colors mt-4 underline-offset-4 hover:underline">
              Restore previous purchase
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}