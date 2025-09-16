import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { LogOut, Settings, Link, Shield, Mail, Eye, EyeOff } from 'lucide-react';
import { useAdmin } from '@/contexts/AdminContext';
import { useToast } from '@/hooks/use-toast';

export const AdminPanel: React.FC = () => {
  const { logout, storeSettings, updateSettings, changePassword, sendVerificationCode, verifyCode } = useAdmin();
  const { toast } = useToast();
  
  // Form states
  const [settingsForm, setSettingsForm] = useState(storeSettings);
  const [passwordForm, setPasswordForm] = useState({
    email: storeSettings.adminEmail,
    verificationCode: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isVerificationSent, setIsVerificationSent] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const handleUpdateSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(settingsForm);
    toast({
      title: "Settings Updated",
      description: "Store settings have been saved successfully",
    });
  };

  const handleSendVerification = () => {
    sendVerificationCode(passwordForm.email);
    setIsVerificationSent(true);
    toast({
      title: "Verification Code Sent",
      description: `Check your email at ${passwordForm.email}`,
    });
  };

  const handleVerifyCode = () => {
    if (verifyCode(passwordForm.verificationCode)) {
      setIsVerified(true);
      toast({
        title: "Code Verified",
        description: "You can now set a new password",
      });
    } else {
      toast({
        title: "Invalid Code",
        description: "The verification code is incorrect or expired",
        variant: "destructive",
      });
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast({
        title: "Password Mismatch",
        description: "New passwords do not match",
        variant: "destructive",
      });
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      toast({
        title: "Password Too Short",
        description: "Password must be at least 6 characters long",
        variant: "destructive",
      });
      return;
    }

    changePassword(passwordForm.newPassword);
    setPasswordForm({
      email: storeSettings.adminEmail,
      verificationCode: '',
      newPassword: '',
      confirmPassword: ''
    });
    setIsVerificationSent(false);
    setIsVerified(false);
    
    toast({
      title: "Password Changed",
      description: "Your admin password has been updated successfully",
    });
  };

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged Out",
      description: "You have been logged out of the admin panel",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-cosmic p-4">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-cinzel font-bold text-3xl text-glow-gold">Admin Panel</h1>
            <p className="text-muted-foreground font-inter">Manage your ARK store settings</p>
          </div>
          <Button variant="destructive" onClick={handleLogout}>
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>

        <Tabs defaultValue="settings" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="settings" className="font-orbitron">
              <Settings className="w-4 h-4 mr-2" />
              Store Settings
            </TabsTrigger>
            <TabsTrigger value="security" className="font-orbitron">
              <Shield className="w-4 h-4 mr-2" />
              Security
            </TabsTrigger>
          </TabsList>

          <TabsContent value="settings">
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-cinzel text-xl">Store Configuration</CardTitle>
                <CardDescription>
                  Update your store name and payment links
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdateSettings} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="storeName" className="font-orbitron">Store Name</Label>
                    <Input
                      id="storeName"
                      value={settingsForm.storeName}
                      onChange={(e) => setSettingsForm({...settingsForm, storeName: e.target.value})}
                      placeholder="Your ARK Server Name"
                      className="bg-card/50 border-border/50"
                    />
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="discordLink" className="font-orbitron flex items-center">
                        <Link className="w-4 h-4 mr-2" />
                        Discord Invite Link
                      </Label>
                      <Input
                        id="discordLink"
                        value={settingsForm.discordLink}
                        onChange={(e) => setSettingsForm({...settingsForm, discordLink: e.target.value})}
                        placeholder="https://discord.gg/your-server"
                        className="bg-card/50 border-border/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="adminEmail" className="font-orbitron flex items-center">
                        <Mail className="w-4 h-4 mr-2" />
                        Admin Email
                      </Label>
                      <Input
                        id="adminEmail"
                        value={settingsForm.adminEmail}
                        onChange={(e) => setSettingsForm({...settingsForm, adminEmail: e.target.value})}
                        placeholder="admin@arkstore.com"
                        className="bg-card/50 border-border/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="cashAppLink" className="font-orbitron">Cash App Link</Label>
                      <Input
                        id="cashAppLink"
                        value={settingsForm.cashAppLink}
                        onChange={(e) => setSettingsForm({...settingsForm, cashAppLink: e.target.value})}
                        placeholder="https://cash.app/$YourTag"
                        className="bg-card/50 border-border/50"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="paypalLink" className="font-orbitron">PayPal Link</Label>
                      <Input
                        id="paypalLink"
                        value={settingsForm.paypalLink}
                        onChange={(e) => setSettingsForm({...settingsForm, paypalLink: e.target.value})}
                        placeholder="https://paypal.me/YourPayPal"
                        className="bg-card/50 border-border/50"
                      />
                    </div>
                  </div>

                  <Button type="submit" variant="epic" size="lg">
                    Save Settings
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-cinzel text-xl">Change Password</CardTitle>
                <CardDescription>
                  Update your admin password with email verification
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleChangePassword} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-orbitron">Email Address</Label>
                    <div className="flex gap-2">
                      <Input
                        id="email"
                        type="email"
                        value={passwordForm.email}
                        onChange={(e) => setPasswordForm({...passwordForm, email: e.target.value})}
                        placeholder="admin@arkstore.com"
                        className="bg-card/50 border-border/50"
                        disabled={isVerificationSent}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleSendVerification}
                        disabled={isVerificationSent}
                      >
                        {isVerificationSent ? "Code Sent" : "Send Code"}
                      </Button>
                    </div>
                  </div>

                  {isVerificationSent && !isVerified && (
                    <div className="space-y-2">
                      <Label htmlFor="verificationCode" className="font-orbitron">Verification Code</Label>
                      <div className="flex gap-2">
                        <Input
                          id="verificationCode"
                          value={passwordForm.verificationCode}
                          onChange={(e) => setPasswordForm({...passwordForm, verificationCode: e.target.value})}
                          placeholder="Enter 6-digit code"
                          className="bg-card/50 border-border/50"
                          maxLength={6}
                        />
                        <Button
                          type="button"
                          variant="outline"
                          onClick={handleVerifyCode}
                        >
                          Verify
                        </Button>
                      </div>
                    </div>
                  )}

                  {isVerified && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="newPassword" className="font-orbitron">New Password</Label>
                        <div className="relative">
                          <Input
                            id="newPassword"
                            type={showPassword ? "text" : "password"}
                            value={passwordForm.newPassword}
                            onChange={(e) => setPasswordForm({...passwordForm, newPassword: e.target.value})}
                            placeholder="Enter new password"
                            className="bg-card/50 border-border/50 pr-10"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <Eye className="h-4 w-4 text-muted-foreground" />
                            )}
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword" className="font-orbitron">Confirm New Password</Label>
                        <Input
                          id="confirmPassword"
                          type={showPassword ? "text" : "password"}
                          value={passwordForm.confirmPassword}
                          onChange={(e) => setPasswordForm({...passwordForm, confirmPassword: e.target.value})}
                          placeholder="Confirm new password"
                          className="bg-card/50 border-border/50"
                        />
                      </div>

                      <Button type="submit" variant="epic" size="lg">
                        Change Password
                      </Button>
                    </>
                  )}
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};