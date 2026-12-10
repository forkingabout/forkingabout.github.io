---
layout: post
title:  "Debian XRDP Installation with XFCE"
date:   2026-12-09 23:42:00 +0000
categories: misc 
---

# XRDP Installation On Debian Running XFCE 

After a fresh Debian server install, I wanted to install an XRDP server. I had a physical login session, but executed the following installation commands via RDP.

To begin install dependancies:

{% highlight bash %}
sudo apt install xfce4 xfce4-goodies xorg dbus-x11 x11-xserver-utils -y
{% endhighlight %}

Install xrdp and add the xrdp user to the ssl-cert group so it can read the default TLS key:

{% highlight bash %}
sudo apt install xrdp -y
sudo adduser xrdp ssl-cert
sudo systemctl restart xrdp
{% endhighlight %}

Quickly make sure the service is running okay:

{% highlight bash %}
sudo systemctl status xrdp
{% endhighlight %}

For some reason port 3389 was open on my device despite it being a fresh install, but in most cases it will be necessary to open the port with `ufw`, `iptables`, or `nft` or something. 

At this point I was able to connect, but the X server was failing to start after authentication. After messing about a bit, I discovered that XFCE was most likely having trouble reusing session components from my existing physical login session. To remedy this I created the `~/.xsession` file and added the following:

{% highlight bash %}
#!/bin/sh
unset DBUS_SESSION_BUS_ADDRESS
unset SESSION_MANAGER

exec dbus-run-session -- startxfce4
{% endhighlight %}

I then made the file executable:

{% highlight bash %}
chmod +x ~/.xsession
{% endhighlight %}

This gives XRDP its own D-Bus session instead of potentially inheriting session state from any physical login session. 

